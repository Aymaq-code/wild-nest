import { UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CabinsCard({ cabins }) {
  return (
    <>
      {cabins.map((cabin) => {
        const discountedPrice =
          cabin.price - (cabin.price * cabin.discount) / 100;
        const maxGuests = cabin.maxGuests || cabin.maxGuest || 0;

        return (
          <li className="cabins_card" key={cabin.id}>
            <div className="cabins_card-image">
              <Image
                src={cabin.image}
                fill
                alt={`${cabin.name} image`}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {cabin.discount > 0 && (
                <span className="card-discount-badge">-{cabin.discount}%</span>
              )}
            </div>

            <div className="cabins_card-details">
              <div className="cabins_card-details-txt">
                <p>{cabin.name}</p>
                <p>
                  <UsersRound size={18} />
                  <span>
                    For up to <span>{maxGuests}</span> guests
                  </span>
                </p>
                <p className="price-row">
                  <span className="price-wrapper">
                    <span className="current-price">
                      ${discountedPrice.toFixed(2)}
                    </span>
                    {cabin.discount > 0 && (
                      <span className="original-price">
                        ${cabin.price.toFixed(2)}
                      </span>
                    )}
                  </span>
                  <span className="nights-info">/ {cabin.nights} nights</span>
                </p>
              </div>

              <div className="cabins_card-details-btns">
                <Link href={`/cabins/${cabin.id}`}>View Details →</Link>
              </div>
            </div>
          </li>
        );
      })}
    </>
  );
}
