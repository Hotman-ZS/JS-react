// function nama component
const ProfileCard = ({photo, name, job, bio}) => {
    return (
        <div style={{
            width:"240px",
            background:"grey",
            padding:"20px",
            marginBottom: "21px",
            borderRadius:"15px",
            boxShadow:"0 0 3px 3px white",
            textAlign: "center"
        }}>
            <img src={photo} alt="" style={{
                width: "100%",
                borderRadius: "50%",
                marginBottom: "15px",
                boxShadow:"0 0 3px 1px white",
                border: "1px solid smokewhite"
            }}/>
            <h3 style={{
                color:"black",
                margin:"5px 0",
                fontWeight:"bold",
                fontSize:"20px",
            }}>{name}</h3>
            <p style={{
                fontSize:"14px",
                color:"black",
                marginBottom:"15px",
            }}>{job}</p>
            <p style={{
                fontSize:"14px",
                color:"black",
                marginBottom:"15px",
            }} >{bio}</p>

            <button>Follow</button>
        </div>
    );
};

export default ProfileCard;