function LeftPanel() {
  return (
    <div className="w-[36%] bg-[#111827] text-white flex flex-col justify-between px-10 py-12">

      {/* Top */}

      <div>

        <p className="uppercase text-[11px] tracking-[0.35em] text-slate-400">
          New Learning Path
        </p>

        <h1 className="text-[48px] font-bold leading-[56px] mt-8">

          Build a goal

          <br />

          worth chasing.

        </h1>

        <p className="text-slate-400 leading-8 mt-8 text-lg">

          Six quick steps.

          <br />

          One roadmap shaped entirely around you.

        </p>

      </div>

      {/* Learning Signal */}

      <div className="border border-slate-700 rounded-3xl p-7">

        <div className="flex justify-between">

          <div>

            <p className="text-slate-400 text-sm">

              Learning Signal

            </p>

            <h2 className="text-4xl font-bold mt-2">

              8.4 hrs

            </h2>

          </div>

          <div className="bg-green-500/15 text-green-400 rounded-full px-3 py-1 h-fit">

            ↑ 18%

          </div>

        </div>

        {/* Graph */}

        <div className="flex items-end gap-2 h-28 mt-10">

          {[40,65,55,85,60,95,72].map((height,index)=>(

            <div
              key={index}
              className="w-3 rounded-full bg-blue-500"
              style={{height:`${height}px`}}
            />

          ))}

        </div>

        <p className="text-slate-400 mt-8 leading-7">

          Consistency is trending above your

          four-week average.

        </p>

      </div>

      {/* Bottom */}

      <div>

        <div className="border-t border-slate-700 mb-8"></div>

        <p className="uppercase text-xs tracking-[0.35em] text-slate-500">

          The SkillSprint Principle

        </p>

        <p className="mt-5 text-xl leading-9">

          Small, deliberate sessions.

          <br />

          Compounding into mastery.

        </p>

      </div>

    </div>
  );
}

export default LeftPanel;