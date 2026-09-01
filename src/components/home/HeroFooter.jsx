import "@/styles/home/heroFooter.css";
import { PawPrint, Star, UserCheck, Wifi } from "lucide-react";

export default function HeroFooter() {
  return (
    <div className="heroFooter">
      {/*Map*/}
      <div className="heroFooter_map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3302.123456!2d67.218458!3d34.850308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1620000000000"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/*Facilities*/}
      <div className="heroFooter_facilities">
        <div className="heroFooter_txt">
          <p>
            Enjoy a seamless stay with modern amenities, thoughtful comforts,
            and everything you need to relax, reconnect, and experience nature
            at its best.
          </p>
        </div>
        <div className="heroFooter_facilities-list">
          <div className="heroFooter_facilities-box">
            Self check-in <UserCheck />
          </div>
          <div className="heroFooter_facilities-box">
            Wifi 20 mbps <Wifi />
          </div>
          <div className="heroFooter_facilities-box">
            Pet friendly <PawPrint />
          </div>
        </div>
      </div>

      {/*Rate*/}
      <div className="heroFooter_rate">
        <span className="heroFooter_rate-num">
          <Star style={{ color: "yellow" }} /> 4.9
        </span>
        <p className="heroFooter_rate-stys">From 6200 stays</p>
      </div>
    </div>
  );
}
