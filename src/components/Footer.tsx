import React from 'react'
import { FacebookIcon } from "../svg/footer/FacebookIcon"
import { InstagramIcon } from "../svg/footer/InstagramIcon"
import { TiktokIcon } from "../svg/footer/TiktokIcon"
import { XIcon } from "../svg/footer/XIcon"
import { YoutubeIcon } from "../svg/footer/YoutubeIcon"
import HinoIconSVG from '../svg/footer/HinoIconSVG'
import LexusIconSVG from '../svg/footer/LexusIconSVG'
import ToyotaGazooRacingIconSVG from '../svg/footer/ToyotaGazooRacingIconSVG'
import KintoIconSVG from '../svg/footer/KintoIconSVG'

type FooterLink = {
    label: string
    url: string
}

type FooterSection = {
    title: string
    links: FooterLink[]
}

const Footer: React.FC = () => {
    const socialLinks = [
        { icon: YoutubeIcon, url: "https://www.youtube.com/toyotaperu", label: "YouTube" },
        { icon: XIcon, url: "https://twitter.com/Toyota_Peru", label: "Twitter" },
        { icon: FacebookIcon, url: "https://www.facebook.com/ToyotaPeru", label: "Facebook" },
        { icon: InstagramIcon, url: "https://www.instagram.com/toyotaperu", label: "Instagram" },
        { icon: TiktokIcon, url: "https://www.tiktok.com/@toyotaperu", label: "TikTok" }
    ]

    const footerSections: FooterSection[] = [
        {
            title: "ENCUENTRA TU TOYOTA",
            links: [
                { label: "Autos Nuevos", url: "/listado-modelos-toyota" },
                { label: "Seminuevos Certificados", url: "/seminuevos" },
                { label: "Cotiza tu seminuevo", url: "https://e.toyotaperu.com.pe/inventory/seminuevos" },
                { label: "Promociones", url: "/ofertas-y-promociones" },
                { label: "Accesorios Toyota", url: "/accesorios" },
                { label: "Por qué comprar un Toyota", url: "/por-que-elegir-un-toyota" },
                { label: "En parte de pago", url: "/en-parte-de-pago" },
                { label: "Toyota Value", url: "/toyota-value" }
            ]
        },
        {
            title: "COMPRA TU TOYOTA",
            links: [
                { label: "Solicita información", url: "/consulta" },
                { label: "Cotiza online", url: "https://e.toyotaperu.com.pe/inventory" },
                { label: "Diseña tu financiamiento", url: "/calculadora-toyota-life" },
                { label: "Comparador de modelos", url: "/escoge-tu-toyota" },
                { label: "Solicita un Test Drive", url: "/prueba-de-manejo" }
            ]
        },
        {
            title: "SERVICIOS TOYOTA",
            links: [
                { label: "Mantenimiento Toyota", url: "/mantenimiento-toyota" },
                { label: "Accesorios Toyota", url: "/accesorios" },
                { label: "Repuestos Toyota", url: "/repuestos-originales" },
                { label: "Seguro Toyota", url: "/seguro-toyota" },
                { label: "Garantía Comercial", url: "/condiciones-vigencia-garantia" },
                { label: "Garantía TOYOTA 10", url: "/garantia-10" },
                { label: "Toyota conmigo", url: "/toyota-conmigo" }
            ]
        },
        {
            title: "MUNDO TOYOTA",
            links: [
                { label: "Quiénes somos", url: "/historia" },
                { label: "Concurso Dreamcar", url: "/concursodreamcar" },
                { label: "Multipathway", url: "/multipathway" },
                { label: "Híbridos Auto-recargables", url: "/toyotahibridos" },
                { label: "Seguridad Toyota", url: "/seguridad" },
                { label: "Toyota Conmigo", url: "/toyota-conmigo" },
                { label: "Transmisión automática y CVT", url: "/cajas-automaticas-cvt-at" },
                { label: "Toyota Gazoo Racing", url: "https://www.tgrperu.com.pe" },
                { label: "Start Your Impossible", url: "/start-your-impossible" },
                { label: "Noticias", url: "/noticias" }
            ]
        },
        {
            title: "CONTÁCTANOS",
            links: [
                { label: "Encuentra tu concesionario", url: "/concesionarios-toyota" },
                { label: "Consultas", url: "/contacto/consultas" },
                { label: "Reclamos", url: "/contacto/reclamos" },
                { label: "Comunicados", url: "/comunicados-toyota" },
                { label: "Llamado a revisión", url: "/llamado-revision" },
                { label: "Takata", url: "/takata" },
                { label: "Preguntas frecuentes", url: "/preguntas-frecuentes" }
            ]
        }
    ]

    const legalLinks = [
        { label: "POLÍTICA DE PRIVACIDAD", url: "/sites/default/files/2024-12/politica-de-privacidad.pdf" },
        { label: "TÉRMINOS Y CONDICIONES", url: "/sites/default/files/2024-12/terminos-condiciones.pdf" },
        { label: "TEXTO LEGAL DE CAMPAÑAS", url: "/sites/default/files/2025-12/toyota-legales-enero.pdf" }
    ]

    return (
        <footer className="w-full xl:h-fit bg-[#202020] text-white py-7">
            <div className="mx-7 lg:mx-0 xl:mx-21 2xl:mx-78 px-4">
                {/* Header Section */}
                <div className="lg:flex lg:flex-wrap lg:justify-between lg:items-center lg:pb-7">
                    {/* Social Icons - Order 2 on desktop */}
                    <div className="flex justify-center gap-4 pb-7 lg:pb-0 lg:order-2">
                        <div className="text-sm lg:text-base flex items-center mr-2">
                            Visítanos también en:
                        </div>
                        <div className="flex gap-2">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon
                                return (
                                    <a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:opacity-80 transition-opacity"
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-7 h-7 text-white" />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    {/* Logo - Order 1 on desktop */}
                    <div className="lg:order-1 py-6 flex justify-center lg:w-48 border-t border-zinc-700 pt-7 lg:pb-0 lg:border-none">
                        <img
                            src="public/logo-toyota-footer.png"
                            alt="Toyota"
                            width="221"
                            height="36"
                            className="max-w-full h-auto"
                        />
                    </div>
                </div>

                {/* Footer Links Section */}
                <div className="flex gap-4 text-xs leading-tight lg:text-sm lg:border-t lg:border-zinc-700 lg:pt-7 ">
                    <div className="gap-3 px-3 columns-2 md:columns-auto md:grid md:grid-cols-3 lg:grid-cols-6 w-full">
                        {footerSections.map((section, index) => (
                            <div key={index} className="mb-6 break-inside-avoid">
                                <h4 className="font-semibold leading-loose mb-2">
                                    <span>{section.title}</span>
                                </h4>
                                <ul className="space-y-1">
                                    {section.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            <a
                                                href={link.url}
                                                className="hover:text-red-600 transition-colors"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Contact Info */}
                        <div className="mb-6 break-inside-avoid">
                            <p className="font-semibold leading-loose text-red-600">
                                LÍNEA GRATUITA*
                            </p>
                            <a
                                href="tel:+080000669"
                                className="hover:text-red-600 transition-colors"
                            >
                                0800-00669
                            </a>
                            <p className="mt-4 leading-tight text-[0.65rem]">
                                *Toyota del Perú es importador y distribuidor exclusivo de la marca TOYOTA en el Perú, no vende al cliente final. Para compra de unidades y repuestos contacte a su concesionario autorizado.
                            </p>
                            <p className="mt-2">
                                <a
                                    href="/canal-de-integridad-toyota"
                                    className="hover:text-red-600 transition-colors"
                                >
                                    CANAL DE INTEGRIDAD TOYOTA
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-zinc-700 pt-7 mt-7">
                    {/* Partner Logos */}
                    <div className="flex  justify-center items-center gap-2 2xl:gap-4 mb-6">
                        <HinoIconSVG className='w-18 md:w-30 h-auto' />
                        <LexusIconSVG className='w-18 md:w-30 h-auto' />
                        <KintoIconSVG className='w-18 md:w-30 h-auto' />
                        <ToyotaGazooRacingIconSVG className='w-18 md:w-30 h-auto' />

                    </div>

                    {/* Copyright & Legal Links */}
                    <div className="text-center text-zinc-400">
                        <div className="text-[0.65rem] lg:text-xs lg:mb-2">
                            © Toyota copyright © all rights reserved
                        </div>
                        <ul className="flex flex-wrap justify-center text-[0.56rem] lg:text-xs gap-x-4 gap-y-1">
                            {legalLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer