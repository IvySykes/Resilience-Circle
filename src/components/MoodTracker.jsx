import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import MultiButton from "./MultiButton";
// Ensure CategoryScale is properly registered
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const moods = ["😊", "😌", "😐", "😞", "😡"];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState("");
  const [moodHistory, setMoodHistory] = useState([]);
  useEffect(() => {
    const savedMoods = JSON.parse(localStorage.getItem("moodHistory")) || [];
    setMoodHistory(savedMoods);
  }, []);

  const saveMood = () => {
    if (!selectedMood) return;
    const updatedMoods = [
      ...moodHistory,
      { mood: selectedMood, date: new Date().toISOString().split("T")[0] },
    ];
    setMoodHistory(updatedMoods);
    localStorage.setItem("moodHistory", JSON.stringify(updatedMoods));
  };

  // Prepare data for the chart with standardized mood tracking (mood per day of the week)
  const weekdays = ["Sun", "Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"];

  const moodData = moodHistory.map((entry) => ({
    x: weekdays[new Date(entry.date).getDay()],
    y: entry.mood,
  }));

  const chartData = {
    labels: weekdays,
    datasets: [
      {
        label: "Mood Trend",
        data: moodData,
        borderColor: "#9747FF",
        backgroundColor: "#D3BDFF",
        borderWidth: 1,
        tension: 0.4,
        pointRadius: 4,
        showLine: true,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "nearest",
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        type: "category",
        labels: moods,
        ticks: {
          maxTicksLimit: 5, // Prevents too many labels from increasing height
          font: {
            size: 14, // Reduce label size if needed
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        width: "340px",
        padding: "12px",
        background: "#E6E6EE",
        position: "sticky",
        top: "120px",
        borderRadius: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        height: "fit-content",
      }}
    >
      <p
        style={{
          color: "var(--Black, rgba(0, 0, 0, 0.80))",
          fontFamily: "DM Sans",
          fontSize: "20px",
          fontStyle: "normal",
          fontWeight: "600",
          lineHeight: "30px",
        }}
      >
        Mood Tracker
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => setSelectedMood(mood)}
            style={{
              //   display: "inline-flex",
              padding: "7px 8px",
              fontSize: "24px",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: "12px",
              transition: "all 0.2s ease-in-out",
              transform: "scale(1)",
              border:
                selectedMood === mood
                  ? "none"
                  : "1px solid var(--Pink, #FFA8DB)",
              backgroundColor:
                selectedMood === mood
                  ? "rgba(255, 168, 219, 0.48)"
                  : "transparent",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {mood}
          </button>
        ))}
      </div>
      <MultiButton
        onClick={saveMood}
        text="Save mood"
        variant="primary"
        size="medium"
      />
      <ul
        style={{
          borderRadius: "8px",
          padding: "8px",
          backgroundColor: "rgba(211, 189, 255, 0.48)",
        }}
      >
        {moodHistory
          .slice(-3)
          .reverse()
          .map((entry, index) => (
            <li
              key={index}
              style={{
                fontSize: "16px",
                borderBottom:
                  index === 2 ? "none" : "1px solid rgba(151, 71, 255, 0.2)",
                paddingTop: "4px",
                paddingBottom: "4px",
                fontFamily: "DM Sans",
                color: "rgba(0,0,0,0.8)",
              }}
            >
              {entry.mood} - {entry.date}
            </li>
          ))}
      </ul>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <p
          style={{
            color: "var(--Black, rgba(0, 0, 0, 0.80))",
            fontFamily: "DM Sans",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "500",
            lineHeight: "24px",
          }}
        >
          Mood Trends Over the Week
        </p>
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
