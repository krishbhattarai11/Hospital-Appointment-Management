import doctorOne from "../assests/1stDoc.jpg";
import doctorTwo from "../assests/3rdDoc.jpg";
import doctorThree from "../assests/2ndDoc.jpg";
import doctorFour from "../assests/4rthDoc.jpg";
import doctorFive from "../assests/5thDoc.jpg";
import doctorSix from "../assests/6thDoc.jpg";
import { apiRequest } from "./api";

const doctorImages = [doctorOne, doctorTwo, doctorThree, doctorFour, doctorFive, doctorSix];

export async function getDoctors() {
  const doctors = await apiRequest("/doctors");
  return doctors.map((doctor, index) => ({
    ...doctor,
    image: doctorImages[index % doctorImages.length],
    about: "Experienced medical professional dedicated to providing quality patient care."
  }));
}

export async function getDoctor(id) {
  const doctor = await apiRequest(`/doctors/${id}`);
  const all = await getDoctors();
  return all.find(item => item.id === doctor.id) || { ...doctor, image: doctorImages[0] };
}
