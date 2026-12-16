import Image from "next/image";

export default function Cards(){
    const url = process.env.CLOUD
    return(
        <>
            <Image
                src={"https://res.cloudinary.com/dyxc1vzy/image/upload/%C3%81breme_tu_Coraz%C3%B3n_-_Jos%C3%A9_Mar%C3%ADa_Casillas_y_Mois%C3%A9s_Casillas_D%C3%ADaz.jpg"}
                alt="Xd"
                width={100}
                height={325}
            />
        </>
    )
}