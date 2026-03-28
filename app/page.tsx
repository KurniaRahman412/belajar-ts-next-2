"use client";
import { useState } from "react";
import { questions } from "@/data/questions";

export default function Home() {
  const [soal, setSoal] = useState<number>(0)
  const [selectedOption, setSelectedOption] = useState<string>("")
  const handleSubmit = (e: React.FormEvent)=>{
    e.preventDefault();
    if (soal < questions.length - 1){
      setSoal(soal + 1);
      setSelectedOption("")
    } else {
      alert("Quiz Selesai")
      setSoal(0)
    }
  }
  return (
    <div>
      <main >
        <h1>Quizz App</h1>
        <form onSubmit={handleSubmit}>
          <h3>
            {questions[soal].question}
          </h3>
          <div className="flex flex-col">
            {questions[soal].options.map((q)=> (
              <div key={q} >
                <input onChange={(e)=> setSelectedOption(e.target.value)} checked={selectedOption===q} type="radio" id={q} name="quiz-option" value={q}></input>
                <label htmlFor={q}>{q}</label>
              </div>
            ))}
          </div>
          <button type="submit"
            className="border-white rounded-md p-2 border cursor-pointer">Kirim
          </button>
        </form>
      </main>
    </div>
  );
}
