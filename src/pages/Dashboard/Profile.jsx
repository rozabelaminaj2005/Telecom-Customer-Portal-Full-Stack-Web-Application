import Welcome from "../../components/ui/Welcome";
import ProfileInfo from "../../components/Profile/ProfileInfo";

function Profile() {
  return (
    <div className="p-6 font-serif md:flex-row gap-6">
      <div>
        <Welcome
          text="Profile settings."
          child="Manage your personal details and preferences."
        />
      </div>
      <div className="flex flex-col lg:flex-row gap-5 mt-6">
        <ProfileInfo />
      </div>
    </div>
  );
}
export default Profile;
