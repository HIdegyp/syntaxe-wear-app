import IconInstragram from "@/assets/images/icon-instagram.svg";
import IconFacebook from "@/assets/images/facebook.svg";
import IconWhatsapp from "@/assets/images/whatsapp.svg";
import IconTiktok from "@/assets/images/tiktok.svg";


const socialLinks = [
    { href: "#", icon: IconInstragram, name: "Instagram" },
    { href: "#", icon: IconFacebook, name: "Facebook" },
    { href: "#", icon: IconWhatsapp, name: "WhatsApp" },
    { href: "#", icon: IconTiktok, name: "TikTok" }
]


export const SocialLinks = () => {
    return (
           <div >
                            <p className="mb-4 text-xl font-medium text-surface-alt">Redes Sociais</p>

                            <ul className="flex gap-4">
                                {socialLinks.map(({ href, icon, name }) => (
                                    <li key={name}>
                                        <a href={href} aria-label={name}>
                                            <img src={icon} alt={name} />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    
    )
}