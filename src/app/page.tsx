import { FaPlay } from "react-icons/fa";
import { IoFilter } from "react-icons/io5";
import Image from "next/image";
import FilterButton from "./components/FilterButton";

export default function Home() {
  const movies = [
    {
      title: "The Crimson Tide",
      year: "2022",
      rating: "4.5",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDsTQZgdKPIyCfUenc9OJpFgsoWr7__4tVZo2TMa0BKNQuiPGZE8r7EWzap6TPyg-lbn1ZAhO8dzulXrrvxSYGpo6C4A0P1kLE8poJrg-UhSCyYZ1RDw8ufAhQx4G3ooAOnkfiBfRFd-462v7LaDavbAZT2KNQKG6bT4frjE2_UPLZjA2SSIuLFAz6mvIJ6t9ymVOdp6MlUkDIfz0AEUiwqWaMF3aWfQ35Rm0XwD26z43HP7tKKxIEynbtZ3STylTffWTx-bRfi8s0",
    },
    {
      title: "Echoes of the Past",
      year: "2023",
      rating: "4.2",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD-4WathhJdYqp2fFDn8d2FaK944wn2LppUHzohraiZ_3OUsqvZl37b4NzD5oqEBXlakbAwoCeSwxXIjTQ5n_17UAmqfoIbTrIXFXy6LiNh3l9siloUP5KYwpZHlZBI8AwPEyDx996cs94AuNfwe2FJLnAnffg61LGN6y_Hcl1wAvMEMFe3aBRg6QNfHIQ52-l2YAJECcMY3uO4M3yqfb1shScqV4iEl1QBXPK-x7yIG_seGtrvm8V7gh2CMq_V8l7OZAqD97bFpd8",
    },
    {
      title: "City of Dreams",
      year: "2021",
      rating: "4.8",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCpFBUJaHbIRvqpuV4jXQ5lLeCnjVCK1p61EfM5z-xUhMfD1D-8amomvrlmtNA3KLMKD4PYmyfcfI-Y2mlPdo9WqCiWDC_rQCxnJQc6gTA8q39LEgNC-5fI7UeJEZJZRWjWIluRTAj2vDC0R1Y8fZI_GLar5lB_pFwc4GaL1RQYeMZRMlRjUL6tndoC7GARphwXmOc2fJjU8L2fW2W4GjnACgebalZ5rW9dEiUICkPvogbVYoaIDzcCFCpDEon2UTg2ZI2BSSHgTAs",
    },
    {
      title: "Whispers of the Wind",
      year: "2022",
      rating: "4.1",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAsWTNxlA_93iVaOjqRIAQ6kSIkq03JilfFnOPDmo5V02ima4Q6NtqJEe_w2VPrIC-0OBtpfjFBxTpQDCZ-lHv8ZeXegJb2dwjMr97lQcdqksPveT6s8HO0k_qaQBkMadSUJjWkgkA7z7UmLk3lsUbOazf83TeaYhIcqucKnxSFpAIZodQg75Wzmcm-R-kBOoLuau9jiyJBKnbK3PlmhgCmZYYQwFtC9gy8-wkk5mADbASyW6IfRAiQRaXpSJo9a7fco62vhwVv3ug",
    },
    {
      title: "The Silent Symphony",
      year: "2023",
      rating: "4.6",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDLqZIr6THfIgdcNt4D4NPC3voyjRUkt651G30-R2P7xH936ZWk2kJwqAgEreBHYkQMWjJ7tcNOd8_rlumR7rclTNn9bhomUs6T1nnJj1g7Hrif99Y1RZn2O-ebm96e-0KfVtoUl0Vvv-R0uzUM4kodeVu3TL0UwNPAIv8lghTEf7Udp9o10phKg7KCwHh-COGXjhfbw0e_OgKtPSumhy2jLkWcEDfYQt3hTLh5m-BMZpbzFNXb4-rHLjexPZd7hOJdCm8r_ycBt3c",
    },
    {
      title: "Beyond the Horizon",
      year: "2020",
      rating: "4.3",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuClA-yZ0VOt8Agvmu_YUwOKJkUauTH0ZlZuwnJlC7wFVG3Cj0Gkyvdn1f4rZIDdX_Gd9aUnKx7Klm9UDkyIGvw1sjDnaLOKwT7_nNh7lRZ-ukglAg_2AzxULq5msI6h1-nsxkYf0a8w9p34BHT3mQoW26Qrk-7tqvAKGTTI_oAeNCDgfQ2vLRz20d6D6mV8tY0QaoIk-fj8znoQ55A8JJ5uAS-FqMFbc0N2Yjo9bsJrtcyxT_7W4qKcnouuJ19xzZ9lm7igTRpiv4VY",
    },
    {
      title: "Shadows of Time",
      year: "2021",
      rating: "4.7",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD57qufrJFF3jFjoeybcN0GdpRxUpmrbvjgRZ-OVkuG86FjR1BNPVGaD7XyVDTVtWKwHVE-1YF5zj0ZIp2vHZZ4JtcljE68VC0W3mj0JWp8E7fNoQIjc2VjWZ92nTEUCQ-QngW3u8QkLZcG5ajndmQEc5XXLDp21uhvnhMGhx6w6yeX3A1K7cbjCVOPaztwFT7TwAIp2sNoSh3suwu7yzzoF4ZTGIYY-Vv5gL4Zh5mXAvr1_mYF3r_Yk9QDDKjjzSBQKQnkQo0ZfXU",
    },
    {
      title: "Fragments of Reality",
      year: "2019",
      rating: "4.0",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDBM8oCRcg_vrK7vTIwYnSFLGBb3Z17apRZuzVh3qk9uLo3BC-HH5URBv8O3LJdF4khIMsUZ0lMvwzjPgV0hw4brN7VG21idY1VVmiRLDoVrBqkbcdCGxGJd2AjixWlwfl9H9lpdMQAj0OPzkkjwnz43vmIRhgIjWTSy2AT63OfvFj4oxnscMdi64LgtC9Db2KpXb3qtefHehhCXG7FNNuBDkocXmoPnv5iq1gkbAVVm8aHx2OejyY6xzncO8Iq2nVUMGpGjK-5HO8",
    },
    {
      title: "Waves of Destiny",
      year: "2020",
      rating: "4.4",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCbqfE_P1ovJqMGLuHqAdAHZqu7E7KmKt7Pg5MLp7aKuvDbfjrdLgLeGxTM99nZ1gJP4U4mZDoJoPBbFv1w75atAgSv9oQXq5Kwvot1hxz_Sq8-ZhHzIGJXQ5eKZJTr_xVBgplK7GFOLYZXIqtIXH5v-3Fe-ccN5vwspPL3gZYt0_2hjGYYVOA7jeIR0D5vjV3QwDJkSJeMLodJCa0WVE7RX6lp9ADUw6vToX9JUDzCT0z40rd3EzmK0G9uNS3rPvdcFBC9a2Sw",
    },
    {
      title: "The Last Dawn",
      year: "2023",
      rating: "4.9",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCCVrsyEBTEJEEu3pKUx8gBFfp3MzXgh9UicviZAcgyhhVShz31LQOFLgzVJHsp80-3nPxiP-4xSW2A4by9UyaGFbskC3-DjZ6wsTq4GxQ-2ShtopGRwpKmf3HBLlDgE2gFawWr8o8KOYrwkGgF_iBdMTwmgo33nTujniQQE6Wss2t7HvvDyYMgzQWlPYuV3YjTcnR0YnGHgvNoehXlz0k6pHs46yX-59N6guzcL9tpgMF8jNWsmLPim2FiwWitwrDYVbC31G1lFmu",
    },
    {
      title: "Journey to Nowhere",
      year: "2018",
      rating: "3.9",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD7bbZ5ixhLX0k1G4BPG13tt4wtNZ6PlXZ6JpZXl9D6g1dI85cQeL9APKm3ZyVoAaj5vVj3uK7qHleLNNN6sPe7blfHufhLZRUqfn1dw_v3f2cxMYcPj1h8uHB7zAtTDbnMYlNYaIcdAKaaMth9TLQhTvNQmLAnq-NCgv94PKe4ETwz2l8N9dYVUMlGJGRFGMLKvdlzACxbT0qY4SMGYDAljG4M1SptkPBWNSWRVErk0n-wks9p8Ygt2i6vN-fmxCrLuJ6p5ZrdiY8",
    },
  ];

  return (
    <div className="bg-[#211111] h-screen">
      {/* 1 - NAV BAR  */}
      <div className="text-white pt-4 pl-4 pr-4 flex justify-between border-b-1 border-gray-500 mx-auto w-full max-w-7xl ">
        {/* ICON + TITLE  */}
        <div className="flex items-center">
          <div className="rounded-full border-2 border-[#ea2a33] p-2 mr-2 ">
            <FaPlay className="h-4 w-4 text-[#ea2a33]" />
          </div>
          <h1 className="text-xl font-medium">CineMatch</h1>
        </div>
        {/* SEARCH BOX  */}
        <div className="flex items-center px-2 py-2 w-full max-w-md rounded-full border-1 border-gray-500">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
            />
          </svg>
          <input
            className="ml-4 flex-1 bg-transparent outline-none"
            type="text"
            placeholder="Search movies..."
          />
        </div>
        {/* USER PREFERENCES */}
        <div className="flex items-center">
          <IoFilter size={30} className="mr-4" />
          <Image
            src="https://img.freepik.com/premium-vector/student-avatar-illustration-user-profile-icon-youth-avatar_118339-4395.jpg"
            width={40}
            height={40}
            className="rounded-full "
            alt="User Image"
          />
        </div>
      </div>
      {/* 2 - CATEGORY BUTTONS */}
      <div className="m-4 flex gap-4 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <FilterButton
          buttonText="Genre"
          filterOptions={["Action", "Adventure", "Fantasy", "Comedy", "Drama"]}
        />
        <FilterButton
          buttonText="Year"
          filterOptions={["2025", "2024", "2023", "2022", "2021"]}
        />
        <FilterButton
          buttonText="Rating"
          filterOptions={["5 Stars", "4 Stars", "3 Stars", "2 Stars", "1 Star"]}
        />
      </div>
      {/* 3 - MOVIE CARDS  */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 px-4">
          {movies.map((movie) => {
            return (
              <div>
                <div className="overflow-hidden rounded-lg">
                  <div
                    className="aspect-[2/3] w-full transform bg-cover bg-center bg-stone-200 transition-transform duration-300 group-hover:scale-105 dark:bg-stone-800"
                    style={{
                      backgroundImage: `url(
              ${movie.image}
            )`,
                    }}
                  ></div>
                </div>
                <h1 className="text-white text-lg font-normal">
                  {movie.title}
                </h1>
                <div className="flex  items-center gap-x-2">
                  <p className=" text-sm text-gray-400">{movie.year}</p>
                  <div className="h-1 w-1 rounded-full bg-red-800"></div>
                  <p className=" text-sm text-gray-400">{movie.rating}</p>
                </div>
              </div>
            );
          })}
        </div>{" "}
      </main>
    </div>
  );
}
