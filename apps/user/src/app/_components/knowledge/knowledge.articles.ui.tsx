"use client";

import { Button } from "@athlon/ui";
import { useEffect, useState } from "react";

export default function KnowledgeArticles(){
  
  return (
    <div>
        <h2 className="text-2xl font-bold">Knowledge Articles</h2>
        <p>Here you can find various articles related to knowledge management.</p>
        <Button
            type="button"
            onClick={() => {
            alert("This is a placeholder for knowledge articles functionality.");
            }}
        >
            Explore Articles
        </Button>   
    </div>
  );
}
