"use client";

import "@/styles/components/cabins/createReservationsForm.css";
import { useSession } from "next-auth/react";
import Avatar from "../ui/Avatar";
import Link from "next/link";
import CreateReservations from "./CreateReservations";

export default function CabinReservation({ cabin, selectedRange }) {
  const { data: session } = useSession();

  if (!session)
    return (
      <div className="notLoginMsg">
        <p className="login-msg">
          <Link href={"/login"}>Log in</Link> to reserve this cabin and continue
          your booking
        </p>
      </div>
    );

  return (
    <div className="reservationForm">
      <div className="head">
        <p className="head_loggedin">Logged as</p>
        <div className="head_avatar">
          <p className="head_name">{session.user.name}</p>
          <Avatar />
        </div>
      </div>

      <CreateReservations cabin={cabin} selectedRange={selectedRange} />
    </div>
  );
}
