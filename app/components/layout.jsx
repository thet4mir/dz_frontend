"use client"
import { useEffect, useState } from "react";
import ChatWidget from "./chat_widget";

const steps = [
  { 
    id: 1, 
    title: "Apple компанийн шинэ iPhone 17 загварын ухаалаг гар утас танилцуулах арга хэмжээний сонин сайхнаас", 
    content: "Улаанбаатарын цагаар өнгөрсөн шөнө Америкийн технологийн аварга компани Apple энэ оны хамгийн том бүтээгдэхүүн танилцуулах арга хэмжээгээ “Awe Dropping” уриан дор Калифорни мужийн Купертино хот дахь төв байрандаа зохион байгууллаа.",
    image: "1.jpg"

  },
  { 
    id: 2, 
    title: "OpenAI компани “PhD түвшний мэдлэг”-тэй GPT-5 загвараа зах зээлд нэвтрүүллээ", 
    content: "Программын кодчилол болон бусад бичих туурвих чиглэлд GPT-5 загвар “PhD түвшин”-д хүрснийг тэр баталжээ.", 
    image: "2.jpeg"
  },
  { 
    id: 3, 
    title: "$4 их наядын зах зээлийн үнэлгээнд хүрсэн дэлхийн анхны компани Nvidia боллоо", 
    content: "Nvidia компанийн үнэлгээ одоо Канад, Мексикийн хөрөнгийн зах зээлүүдийг нийлүүлснээс том, Их Британид бүртгэлтэй нийт компаниудын нийлбэр үнэлгээнээс ч том болоод байна.", 
    image: "3.jpg" 
  },
  { 
    id: 4, 
    title: "OpenAI компани Монгол улсын эрчим хүчний суурилагдсан хүчин чадлаас гурав дахин их чадалтай дата төвийг түрээслэхээр болжээ", 
    content: "Хиймэл оюуны технологийн OpenAI компани АНУ-ын засаг захиргааны дэмжлэгтэй хэрэгжүүлж буй Stargate төсөлдөө зориулан Oracle компаниас асар их хэмжээний хүчин чадалтай дата төвүүдийг түрээслэхээр болсныг эх сурвалжууд өчигдөр мэдээлжээ.", 
    image: "4.jpg"
  },
];
console.log(steps)
export default function Layout() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElepsed] = useState(0)

  useEffect(() => {
    const duration = 10000; // 10 seconds
    const interval = 100; // update every 100ms
    let elapsed = 0;
    
    const timer = setInterval(() => {
      elapsed += interval;
      setProgress((elapsed / duration) * 100);

      if (elapsed >= duration) {
        setCurrentStep((prev) => (prev + 1) % steps.length);
        elapsed = 0;
        setProgress(0);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [currentStep]);

  const selectItem = (e, id) => {
    e.preventDefault();
    setCurrentStep(id -1);
    setProgress(0);
  }

  return (
    <div className="container mx-auto">
      <section className="pt-12">
        <div className="grid grid-cols-4 gap-6">
          {/* Content */}
          <div className="col-span-3 col-start-2 relative">
              <div className="absolute grid grid-cols-8 h-96 p-6 w-xl rounded-xl shadow-lg border border-blue-200 border-2 bg-white text-center w-64 top-1/5 -left-50 -translate-x-1/2 z-1">
                <div className="col-span-7 col-start-1 flex-col content-between text-left">
                  <h1 className="text-2xl">
                    {steps[currentStep].title}
                  </h1>
                  <p>
                    {steps[currentStep].content}
                  </p>
                  <br></br>
                  <a href="#" className="bg-blue-200 rounded-full button px-8 py-2"> дэлгэрэнгүй </a>
                </div>
                <div className="flex flex-col content-start">
                  {/* Circles */}
                  {steps.map((step, index) => (
                    <div key={step.id} className="relative w-12 h-12 cursor-pointer" onClick={(e) => selectItem(e, step.id)}>
                        <svg className="w-12 h-12 transform -rotate-90">
                        {index === currentStep && (
                            <circle
                            cx="24"
                            cy="24"
                            r="16"
                            stroke="#3b82f6"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={
                                2 * Math.PI * 16 * (1 - progress / 100)
                            }
                            strokeLinecap="round"
                            />
                        )}
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-sm pointer bg-brand">
                          {step.id}
                        </span>
                    </div>
                  ))}
                </div>
              </div>
              <img src={steps[currentStep].image} key={steps[currentStep].image} className="w-full h-150 object-cover block opacity-0 animate-fadeIn"/>
          </div>
        </div>
      </section>
        
      <ChatWidget/>
    </div>
  );
}
