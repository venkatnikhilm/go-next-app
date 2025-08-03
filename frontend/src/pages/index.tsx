import React from "react";
import UserInterface from "@/components/UserInterface";

const Home: React.FC = () => {
    return (
      <main className="flex flex-wrap justify-center items-start min-h-screen bg-gray-100 p-4">
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <UserInterface backendName="go" />
      </div>
      </main>
      
    )
}

export default Home;