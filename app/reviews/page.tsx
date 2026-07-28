"use client";

import { useEffect, useState } from "react";


type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
};


export default function ReviewsPage() {

  const [reviews, setReviews] = useState<Review[]>([]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [message, setMessage] = useState("");


  async function loadReviews() {

    const res = await fetch("/api/reviews");

    const data = await res.json();

    if(data.success){
      setReviews(data.reviews);
    }

  }


  useEffect(() => {

    loadReviews();

  }, []);



  async function submitReview(e: React.FormEvent){

    e.preventDefault();


    const res = await fetch("/api/reviews",{

      method:"POST",

      headers:{
        "Content-Type":"application/json",
      },

      body:JSON.stringify({
        name,
        rating,
        comment,
      })

    });


    const data = await res.json();


    if(data.success){

      setMessage(
        "Merci ! Votre avis sera publié après validation."
      );

      setName("");
      setComment("");
      setRating(5);

    }

  }



return (

<main className="reviews-page">


{/* HEADER */}

<section className="reviews-header">

<p className="subtitle">
L'AVIS DE NOS CLIENTS
</p>

<h1>
⭐ Ce que nos clients disent de nous
</h1>

<p>
Votre satisfaction est notre plus belle récompense.
Découvrez les expériences de nos clients.
</p>

</section>



{/* FORMULAIRE */}

<section className="review-form-section">


<h2>
Donnez votre avis
</h2>


<form 
className="review-form"
onSubmit={submitReview}
>


<input
type="text"
placeholder="Votre nom"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>


<select
value={rating}
onChange={(e)=>setRating(Number(e.target.value))}
>

<option value="5">
⭐⭐⭐⭐⭐
</option>

<option value="4">
⭐⭐⭐⭐
</option>

<option value="3">
⭐⭐⭐
</option>

<option value="2">
⭐⭐
</option>

<option value="1">
⭐
</option>

</select>


<textarea
placeholder="Votre commentaire"
value={comment}
onChange={(e)=>setComment(e.target.value)}
required
/>


<button className="primary-button">

Envoyer mon avis

</button>


</form>


<p>
{message}
</p>


</section>




{/* AVIS CLIENTS */}


<section className="reviews-list">


<h2>
Avis de nos clients
</h2>


<div className="reviews-grid">


{reviews.map((review)=>(


<div 
className="review-card"
key={review.id}
>


<h3>
{review.name}
</h3>


<div className="stars">

{"⭐".repeat(review.rating)}

</div>


<p>
{review.comment}
</p>


</div>


))}


</div>


</section>


</main>

);

}