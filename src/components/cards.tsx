export const learningStats = [
  {
    title: "Total Courses",
    value: 26,
  },
  {
    title: "Quiz Sessions",
    value: 12,
  },
  {
    title: "Active Courses",
    value: 10,
  },
  {
    title: "Completed Courses",
    value: 16,
  }
];


export function Cards() {
  return (
    <div className="flex gap-20 m-20">
      {
        learningStats.map((item) => (
          <div key={item.title} className="border p-5 rounded-2xl flex flex-col gap-3">
            <div className="flex gap-2">    
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 ">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
                <p className="font-semibold text-xl">{item.title}</p>
            </div>
            <p className="font-semibold flex items-center justify-center text-lg">{item.value}</p>
          </div>
        ))
      }
    </div>
  )
}

