"use client";
import { useState } from "react";
import { questions } from "@/data/questions";
import { QuizStatus } from "@/types/quiz";
import { stat } from "fs";

export default function Home() {
  const [soal, setSoal] = useState<number>(0)
  const [selectedOption, setSelectedOption] = useState<string>("")
  const [score, setScore] = useState<number>(0);
  const [status, setStatus] = useState<QuizStatus>('START')

  const handleSubmit = (e: React.FormEvent)=>{
    e.preventDefault();
    if(selectedOption === questions[soal].correctAnswer){
      setScore((prev) => prev + 1)
    }
    if (soal < questions.length - 1){
      setSoal(soal + 1);
      setSelectedOption("")
    } else {
      setStatus('RESULT')      
    }
  }
  const reset = ()=>{
    setSoal(0)
    setScore(0)
    setStatus("START")
  }
  return (
    <div className="m-auto">
      <main className="w-200 text-center border border-white p-6 min-h-100">
        <h1 className="text-2xl font-bold text-center mb-20">Quizz App</h1>
        {status === 'START' && (
          <form onSubmit={handleSubmit}>
            <h2 className={score > 3 ? "text-green-500" : "text-red-500"} >Skor kamu : {score} / {questions.length}</h2>
            <h3>
              {questions[soal].question}
            </h3>
            <div className="flex justify-center gap-12">
              {questions[soal].options.map((q)=> (
                <div key={q} className="p-3">
                  <input onChange={(e)=> setSelectedOption(e.target.value)} checked={selectedOption===q} type="radio" id={q} name="quiz-option" value={q}></input>
                  <label htmlFor={q}>{q}</label>
                </div>
              ))}
            </div>
            <button type="submit"
              className="border-white rounded-md p-2 border cursor-pointer">Kirim
            </button>
          </form>
        )} 
        {status === 'RESULT' && (
          <div>
            <h2 className="text-2xl">{score} / {questions.length}</h2>
            <button onClick={reset}
            className="border border-white rounded-xl p-3 cursor-pointer">Mulai Ulang</button>
          </div>
        )}
      </main>
    </div>
  );
}
