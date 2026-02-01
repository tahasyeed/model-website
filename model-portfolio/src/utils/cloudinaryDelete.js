import axios from "axios";

export async function deleteFromCloudinary(publicId) {
  const res = await axios.delete("http://localhost:5000/api/delete-cloudinary", {
    data: { publicId },
  });

  return res.data;
}
