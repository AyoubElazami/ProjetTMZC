'use client';

import React, { useEffect } from "react";
import  Footer  from "../../component/Footer/page";
import Link from "next/link";
export default function Acceuil() {
     
    const [count, setCount] = React.useState(3);
    
    useEffect(() => {
        console.log("Un changement apparait", count);
    }, [count]);

    return (
        <div>
            <div>
                <h1>
                    Hello la page d acceuil
                </h1>
                <button onClick={() => setCount(count+1)}>

                    Click me
                </button>

            </div>
            <div className="bg-yellow-700 flex flex-direction-column  space-x-20">
                <h1>{count}</h1>
                <p className="align-center text-2xl font-bold text-gray-800 mb-4">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit
                </p>
                <Link className="bg-amber-500" href="/">
                Hello revenue en arriere 
                
                </Link>
                <p>

                </p>

            </div>

           <Footer />

        </div>
    );

}