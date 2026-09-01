import "@/styles/components/cabins/cabinDetailsPage.css";
import CabinBooking from "@/components/cabins/CabinBooking";
import SeeMore from "@/components/cabins/SeeMore";
import { getCabin } from "@/lib/data-service";
import Image from "next/image";
import Link from "next/link";
import CabinNotFound from "@/components/cabins/CabinNotFound";
import { Banknote, CalendarDays, UsersRound } from "lucide-react";

export default async function Page({ params }) {
  const { cabinId } = await params;
  const cabin = await getCabin(cabinId);

  const discountedPrice = cabin.price - (cabin.price * cabin.discount) / 100;

  return (
    <>
      {!cabin ? (
        <CabinNotFound />
      ) : (
        <>
          <main className="cabinDetailsPage container">
            <section className="cabinDetails">
              {/* IMAGE */}
              <div className="cabinDetailsImage">
                <Image
                  src={cabin.image}
                  alt={cabin.name}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className="cabin-image"
                />

                {cabin.discount > 0 && (
                  <span className="discountBadge">-{cabin.discount}% OFF</span>
                )}
              </div>

              {/* CONTENT PANEL */}
              <div className="cabinDetailsPanel">
                <div className="cabinDetailsPanel-inner">
                  {/* TITLE */}
                  <div className="cabinTitle">
                    <span className="cabinNumber">
                      CABIN #{String(cabinId).padStart(3, "0")}
                    </span>
                    <h1>{cabin.name}</h1>
                  </div>

                  {/* DESCRIPTION */}
                  <div className="cabinDescription">
                    <SeeMore description={cabin.description} />
                  </div>

                  {/* INFO */}
                  <div className="cabinInfo">
                    <div className="cabinInfoItem">
                      <span className="infoIcon">
                        <UsersRound />
                      </span>
                      <div>
                        <span>Guests</span>
                        <strong>Up to {cabin.maxGuests} guests</strong>
                      </div>
                    </div>

                    <div className="cabinInfoItem">
                      <span className="infoIcon">
                        <CalendarDays />
                      </span>
                      <div>
                        <span>Stay</span>
                        <strong>{cabin.nights} nights</strong>
                      </div>
                    </div>

                    <div className="cabinInfoItem">
                      <span className="infoIcon">
                        <Banknote />
                      </span>
                      <div>
                        <span>Price</span>
                        <strong>
                          ${discountedPrice.toFixed(2)}
                          {cabin.discount > 0 && (
                            <span className="original-price">
                              ${cabin.price.toFixed(2)}
                            </span>
                          )}
                          <span className="per-night"> / night</span>
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Booking Section */}
            <CabinBooking cabin={cabin} />
          </main>
        </>
      )}
    </>
  );
}
