import ProfileCard from "../components/ProfileCard";
import { useState, useEffect } from "react";
import axios from "axios";
import photo from "../assets/150.jpg";

const ProfilePage = () => {
    const [profile, setProfile] = useState(null);

    const fetchProfile = async () => {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://127.0.0.1:8000/api/me", {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
            },
        });
        setProfile(res?.data?.data ?? null);  

    };

    console.log(profile);

    useEffect(() => {
        fetchProfile();
    }, []);
    return <ProfileCard photo={photo} name={profile?.name} job={profile?.email} />;
};

export default ProfilePage;