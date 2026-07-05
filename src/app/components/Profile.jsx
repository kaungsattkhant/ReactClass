export default function Profile({profile}) {
    const style = {
        profile : {
            "border-radius":"50%",
            "size":"50",
            "display":"inline-block",
        }
    }
    return (
        <div>
            <h3> {profile.name} </h3>
             <img
      src={profile.image}
      alt="Katherine Johnson"
    //   wiidth={200}
    //   height={300}
      style={style.profile}
    />
        </div>
    )
}

export function AnotherProfile() {
    return ( 
         <div>
            {/* <h3> Another Profile </h3> */}
             <img
      src="https://react.dev/images/docs/scientists/MK3eW3Am.jpg"
      alt="Katherine Johnson"
      wiidth={200}
      height={300}
    />
        </div>
    )
}