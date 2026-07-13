import GymDesktopApplication from "../../assets/images/GymDesktopApplication.jpg";
import InternAttendaceTracker from "../../assets/images/InternAttendanceTracker.jpg";
import GymProgressTracker from "../../assets/images/GymProgressTracker.png";

export const projects = [
    {
        id: 1,
        title: "Gym Desktop Application",
        description: "System that handles the data of members, trainers, and admin efficiently by storing it on database. This keeps the data organize and easy to find compare to traditional way.",
        tags: ["VB.net"],
        image: GymDesktopApplication
    },

    {
        id: 2,
        title: "Intern Face Recognition Attendance Tracker",
        description: "Intern Web Application that handles the intern attendance accurately with the use of Face Recognition technology, the system handles the data of interns, it stores the exact time of their time in and calculates the sum of completed hours after their time out. It also shows how much remaining time do intern have and notify the intern if they already completed their required time, and by the use of this system this will provide an easy management of intern's day by day attendance accurately and effectively.",
        tags: ["Html", "CSS", "JavaScript", "PHP", "MySql", "Face-api.js",],
        image: InternAttendaceTracker
    },

    {
        id: 3,
        title: "Gym Tracker Web Application",
        description: "Intern Web Application that handles the intern attendance accurately with the use of Face Recognition technology, the system handles the data of interns, it stores the exact time of their time in and calculates the sum of completed hours after their time out. It also shows how much remaining time do intern have and notify the intern if they already completed their required time, and by the use of this system this will provide an easy management of intern's day by day attendance accurately and effectively.",
        tags: ["Html", "CSS", "JavaScript", "PHP", "MySql", "Bootstrap", ],
        image: GymProgressTracker
    },

];