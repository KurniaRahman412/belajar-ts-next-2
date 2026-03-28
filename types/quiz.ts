// types/quiz.ts

export interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: string;
}

export type QuizStatus = 'START' | 'QUIZ' | 'RESULT';