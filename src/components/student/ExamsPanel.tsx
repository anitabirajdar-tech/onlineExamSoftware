import React, { useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { saveResult } from './ResultsPanel';

type Exam = { id: string; title: string; date?: string; duration?: number }; // duration in minutes (ignored; we use fixed 5)
type Question = {
	id: string;
	text: string;
	options: { id: string; text: string }[];
	correctOptionId?: string; // kept private until evaluation
};

const LEVELS = ['Beginner', 'Level 1', 'Level 2', 'Level 3'];

export default function ExamsPanel({
	exams,
	subject = 'all',
	preferredLevel = null,
	studentId,
	onResult,
}: {
	exams: Exam[];
	subject?: 'all' | 'abacus' | 'vedic';
	preferredLevel?: string | null;
	studentId?: string | null;
	onResult?: (r: { id: string; examId: string; studentId: string; score?: number }) => void;
}) {
	const [activeExam, setActiveExam] = useState<Exam | null>(null);
	const [selectingLevel, setSelectingLevel] = useState(false);
	const [selectedExamForStart, setSelectedExamForStart] = useState<Exam | null>(null);

	const [questions, setQuestions] = useState<Question[]>([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [answers, setAnswers] = useState<Record<string, string>>({});
	const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
	const [inExam, setInExam] = useState(false);
	const [takenExams, setTakenExams] = useState<Record<string, boolean>>({});
	const timerRef = useRef<number | null>(null);

	// generate N mock questions for a given level and exam
	function generateMockQuestions(examId: string, level: string, count = 20): Question[] {
		const qs: Question[] = [];
		for (let i = 1; i <= count; i++) {
			// generate numbers based on level (keep previous logic)
			let a = Math.floor(Math.random() * 20) + 1;
			let b = Math.floor(Math.random() * 10) + 1;
			// vary difficulty slightly by level string length/hash
			if (level.includes('Level 2')) { a += 10; b += 5; }
			if (level.includes('Level 3')) { a += 20; b += 10; }
			const correct = a + b;
			const opts = new Set<number>([correct]);
			while (opts.size < 4) {
				const delta = Math.floor(Math.random() * 10) - 5;
				opts.add(Math.max(1, correct + delta));
			}
			const optArr = Array.from(opts).sort(() => Math.random() - 0.5).map((val, idx) => ({ id: String(idx), text: String(val) }));
			const correctId = optArr.find(o => Number(o.text) === correct)?.id;
			qs.push({
				id: `${examId}-${level}-${i}`,
				text: `${level} - Q${i}: What is ${a} + ${b}?`,
				options: optArr,
				correctOptionId: correctId,
			});
		}
		return qs;
	}

	function formatTime(sec: number) {
		const m = Math.floor(sec / 60).toString().padStart(2, '0');
		const s = (sec % 60).toString().padStart(2, '0');
		return `${m}:${s}`;
	}

	// invoked when user clicks Start on an exam: ask for level
	function onRequestStartExam(exam: Exam) {
		if (takenExams[exam.id]) {
			Alert.alert('Exam taken', 'You have already submitted this exam. Results will be released later.');
			return;
		}
		// If a preferredLevel is provided (student registered level or preselection), start immediately with that level.
		if (preferredLevel) {
			beginExamWithLevel(preferredLevel, exam);
			return;
		}
		setSelectedExamForStart(exam);
		setSelectingLevel(true);
	}

	// when level chosen, actually begin (5 minutes, 20 questions). Accept optional exam arg.
	function beginExamWithLevel(level: string, examArg?: Exam) {
		const examToUse = examArg ?? selectedExamForStart;
		if (!examToUse) return;
		const fullLevelLabel = subject === 'all' ? level : `${subject.toUpperCase()} - ${level}`;
		const qs = generateMockQuestions(examToUse.id, fullLevelLabel, 20);
		setActiveExam(examToUse);
		setQuestions(qs);
		setCurrentIndex(0);
		setAnswers({});
		setSecondsLeft(5 * 60); // fixed 5 minutes
		setInExam(true);
		setSelectingLevel(false);
		setSelectedExamForStart(null);
	}

	// timer effect
	useEffect(() => {
		if (!inExam || secondsLeft == null) return;
		if (timerRef.current) clearInterval(timerRef.current);
		timerRef.current = setInterval(() => {
			setSecondsLeft(prev => {
				if (prev == null) return null;
				if (prev <= 1) {
					if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
					handleSubmit(true);
					return 0;
				}
				return prev - 1;
			});
		}, 1000) as unknown as number;

		return () => {
			if (timerRef.current) clearInterval(timerRef.current);
			timerRef.current = null;
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [inExam, activeExam]);

	function selectOption(questionId: string, optionId: string) {
		setAnswers(prev => ({ ...prev, [questionId]: optionId }));
	}
	function goNext() { setCurrentIndex(i => Math.min(i + 1, questions.length - 1)); }
	function goPrev() { setCurrentIndex(i => Math.max(i - 1, 0)); }

	async function handleSubmit(auto = false) {
		// compute score silently
		let score = 0;
		for (const q of questions) {
			const given = answers[q.id];
			if (given && q.correctOptionId && given === q.correctOptionId) score += 1;
		}
		// persist result: try Supabase via saveResult; otherwise call onResult (devMode)
		try {
			if (studentId && activeExam) {
				// try saving via Supabase helper
				try {
					const saved = await saveResult(studentId, activeExam.id, score);
					// notify parent if provided
					if (onResult && saved) onResult({ id: saved.id ?? `${Date.now()}`, examId: activeExam.id, studentId, score });
				} catch (err) {
					// Supabase not configured / error — fallback to onResult for local storage if provided
					if (onResult) {
						onResult({ id: `dev-${Date.now()}`, examId: activeExam.id, studentId, score });
					}
				}
			}
		} catch (e) {
			// ignore persistence errors (we still clear exam)
		}

		// mark taken and cleanup
		if (activeExam) setTakenExams(prev => ({ ...prev, [activeExam.id]: true }));
		setInExam(false);
		setActiveExam(null);
		setQuestions([]);
		setCurrentIndex(0);
		setAnswers({});
		setSecondsLeft(null);
		if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
		// Do not show score now
		Alert.alert(auto ? 'Time up' : 'Submitted', 'Exam submitted — results will be released later.');
	}

	// in-exam view: one question per screen
	if (inExam && activeExam && questions.length > 0) {
		const q = questions[currentIndex];
		return (
			<View style={styles.card}>
				<View style={styles.examHeader}>
					<Text style={styles.title}>{activeExam.title}</Text>
					<Text style={styles.timer}>{secondsLeft != null ? formatTime(secondsLeft) : '--:--'}</Text>
				</View>

				<View style={styles.questionBox}>
					<Text style={styles.questionNumber}>Question {currentIndex + 1} of {questions.length}</Text>
					<Text style={styles.questionText}>{q.text}</Text>
				</View>

				<View style={{ marginTop: 12 }}>
					{q.options.map(opt => {
						const selected = answers[q.id] === opt.id;
						return (
							<TouchableOpacity
								key={opt.id}
								onPress={() => selectOption(q.id, opt.id)}
								style={[styles.optionBtn, selected && styles.optionBtnSelected]}
							>
								<Text style={[styles.optionText, selected && styles.optionTextSelected]}>{opt.text}</Text>
							</TouchableOpacity>
						);
					})}
				</View>

				<View style={styles.actionsRow}>
					<TouchableOpacity onPress={goPrev} style={[styles.smallBtn, currentIndex === 0 && styles.smallBtnDisabled]} disabled={currentIndex === 0}>
						<Text style={styles.smallBtnText}>Prev</Text>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={() => {
							if (currentIndex === questions.length - 1) {
								Alert.alert('Submit Exam', 'Are you sure you want to submit? You will not see results immediately.', [
									{ text: 'Cancel', style: 'cancel' },
									{ text: 'Submit', onPress: () => handleSubmit(false) },
								]);
								return;
							}
							goNext();
						}}
						style={styles.primaryBtn}
					>
						<Text style={styles.primaryBtnText}>{currentIndex === questions.length - 1 ? 'Submit' : 'Next'}</Text>
					</TouchableOpacity>
				</View>
			</View>
		);
	}

	// Level selection UI
	if (selectingLevel && selectedExamForStart) {
		return (
			<View style={styles.card}>
				<Text style={styles.title}>Select Level for {selectedExamForStart.title}</Text>
				<View style={{ marginTop: 12 }}>
					{LEVELS.map(l => (
						<TouchableOpacity key={l} onPress={() => beginExamWithLevel(l)} style={styles.levelBtn}>
							<Text style={styles.levelBtnText}>{l}</Text>
						</TouchableOpacity>
					))}
					<TouchableOpacity onPress={() => { setSelectingLevel(false); setSelectedExamForStart(null); }} style={[styles.levelBtn, { backgroundColor: '#eee', marginTop: 10 }]}>
						<Text>Cancel</Text>
					</TouchableOpacity>
				</View>
			</View>
		);
	}

	// list view
	return (
		<View style={styles.card}>
			<Text style={styles.title}>Available Exams</Text>
			<FlatList
				data={exams}
				keyExtractor={i => i.id}
				renderItem={({ item }) => {
					const taken = !!takenExams[item.id];
					return (
						<View style={styles.row}>
							<View style={{ flex: 1 }}>
								<Text style={styles.exam}>{item.title}</Text>
								<Text style={styles.sub}>{item.date ?? 'TBA'} • {item.duration ?? '-'} min</Text>
							</View>
							<TouchableOpacity
								style={[styles.button, taken && styles.buttonDisabled]}
								onPress={() => onRequestStartExam(item)}
								disabled={taken}
							>
								<Text style={styles.buttonText}>{taken ? 'Taken' : 'Start'}</Text>
							</TouchableOpacity>
						</View>
					);
				}}
				ListEmptyComponent={<Text style={styles.emptyText}>No upcoming exams right now.</Text>}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	card: { backgroundColor: '#fff', padding: 20, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
	title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#333' },
	row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
	exam: { fontWeight: '600', fontSize: 16, color: '#333' },
	sub: { color: '#888', fontSize: 12, marginTop: 2 },
	button: { backgroundColor: '#7ED321', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
	buttonDisabled: { backgroundColor: '#CCC' },
	buttonText: { color: '#fff', fontWeight: 'bold' },

	// exam view
	examHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
	timer: { fontWeight: '700', color: '#D0021B' },
	questionBox: { backgroundColor: '#F8F9FB', padding: 14, borderRadius: 10, marginBottom: 8 },
	questionNumber: { color: '#666', marginBottom: 6 },
	questionText: { fontSize: 16, fontWeight: '600', color: '#222' },

	optionBtn: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 8, backgroundColor: '#fff' },
	optionBtnSelected: { backgroundColor: '#4A90E2', borderColor: '#4A90E2' },
	optionText: { color: '#333' },
	optionTextSelected: { color: '#fff', fontWeight: '700' },

	actionsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
	smallBtn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#EFEFEF' },
	smallBtnDisabled: { opacity: 0.5 },
	smallBtnText: { color: '#333' },
	primaryBtn: { backgroundColor: '#4A90E2', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
	primaryBtnText: { color: '#fff', fontWeight: '700' },

	levelBtn: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#EAEAEA', marginBottom: 8, backgroundColor: '#fff' },
	levelBtnText: { fontWeight: '600' },

	emptyText: { color: '#888', textAlign: 'center', marginTop: 20, fontStyle: 'italic' },
});
