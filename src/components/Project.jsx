// const projects = [
//   { year: "2020 - ONGOING", title: "Tomorrowland" },
//   { year: "2018 - TODAY", title: "Navy Pier" },
//   { year: "2015 - TODAY", title: "MSI Chicago" },
//   { year: "2016", title: "This Was Louise's Phone" },
//   { year: "2012 - TODAY", title: "KIKK Festival 2018" },
//   { year: "2017", title: "The Kennedy Center" },
//   { year: "2016 - ONGOING", title: "Royal Opera of Wallonia" },
// ];
const projects = [
  {
    year: "2020 - ONGOING",
    title: "Tomorrowland",
    bg: "/background/bg_2.png",
    blend: "rgb(4, 7, 24)",
    mat: "mat19"
  },
  {
    year: "2018 - TODAY",
    title: "Navy Pier",
    bg: "/background/bg_3.png",
    blend: "rgb(8, 18, 50)",
    mat: "mat8"
  },
  {
    year: "2015 - TODAY",
    title: "MSI Chicago",
    bg: "/background/bg_4.png",
    blend: "rgb(10, 20, 70)",
    mat: "mat9"
  },
  {
    year: "2016",
    title: "This Was Louise's Phone",
    bg: "/background/bg_5.png",
    blend: "rgb(25, 15, 45)",
    mat: "mat12"
  },
  {
    year: "2012 - TODAY",
    title: "KIKK Festival 2018",
    bg: "/background/bg_6.png",
    blend: "rgba(1, 15, 92, 0.7)",
    mat: "mat10"
  },
  {
    year: "2017",
    title: "The Kennedy Center",
    bg: "/background/bg_7.png",
    blend: "rgb(15, 25, 60)",
    mat: "mat8"
  },
  {
    year: "2016 - ONGOING",
    title: "Royal Opera of Wallonia",
    bg: "/background/bg_8.png",
    blend: "rgb(120, 10, 10)",
    mat: "mat13"
  }
];
export default function Projects({setBgImage,setBlendColor,setmat}) {
  return (
    <div
            className="px-20 py-20 "
            style={{
                marginLeft: "6rem",
                marginTop: "10rem"
            }}
            >
      <div className="mb-20">
        <p className="uppercase tracking-[0.5em] text-white/30 text-xs">
          Featured Projects
        </p>
      </div>

      {projects.map((item, index) => (
        <div
            key={index}
            className="
                project-row
                flex
                items-center
                gap-12
                py-4
                group
                cursor-pointer
            "
            style={{
                marginLeft: "6rem",
                marginTop: "5rem",
            }}
            onMouseEnter={() => {setBgImage(item.bg);
                                setBlendColor(item.blend);
                                setmat(item.mat);
                            }}
            onMouseLeave={() => {setBgImage("/background-m_1.png")
                                setBlendColor("rgba(4,7,24,0.55)"); 
                                setmat("mat2")
            }}
            >
            {/* Year */}
            <div
                className="
                w-[180px]
                shrink-0
                text-white/20
                text-xs
                tracking-[0.3em]
                uppercase
                transition-all
                duration-500
                group-hover:text-white
                "
            >
                {item.year}
            </div>

            {/* Title */}
            <h2
                className="
                text-[4.5vw]
                leading-[0.9]
                tracking-[-0.04em]
                text-white/[0.08]
                transition-all
                duration-500
                group-hover:text-white
                group-hover:translate-x-3
                "
                style={{
                fontFamily: "Cormorant Garamond, serif",
                fontWeight: 300,
                }}
            >
                {item.title}
            </h2>
            </div>
      ))}
    </div>
  );
}