import Image from "next/image";
import { logo } from "../app/assets";
import { socialMedia } from "../app/constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Footer = () => (
  <section className="w-full flex justify-center items-center sm:py-16 py-12 flex-col">
    <div className="w-full flex justify-between items-center md:flex-row flex-col pt-8 border-t border-white/10">
      <div className="flex flex-row items-center gap-2.5">
        <Image src={logo} alt="" className="w-8 h-8" />
        <p className="font-inter font-normal text-base text-white/80">
          Finvest Analysis
        </p>
      </div>
      <div className="flex flex-row gap-4 md:mt-0 mt-6">
        {socialMedia.map((social) => (
          <a
            key={social.id}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-white/60 hover:text-white transition-colors"
          >
            <FontAwesomeIcon
              icon={social.icon}
              className="w-5 h-5"
            />
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Footer;
