"use client";
import React, { useState } from "react";
import Button from "./button2";
import { ChevronDown, ChevronUp } from "lucide-react";
import { twMerge } from "tailwind-merge";

type Medication = {
  id: number;
  code: string;
  description: string;
};

interface CollapsibleItemProps {
  item: Medication;
  onToggle?: (isOpen: boolean) => void;
  defaultOpen?: boolean;
}

const CollapsibleItem: React.FC<CollapsibleItemProps> = ({
  item,
  onToggle,
  defaultOpen = false,
}) => {
  const [isItemOpen, setIsItemOpen] = useState(!!defaultOpen);

  return (
    <>
    <div 
      key={item.id} 
      onClick={(e) => {
        e.preventDefault();
        if (onToggle) onToggle(isItemOpen);
        setIsItemOpen(() => !isItemOpen);
      }}
      className="flex justify-between items-center p-2 border-b border-gray-300"
    >
      <div className="flex gap-x-4">
        <span className="text-sm font-semibold">{item.code}</span>
        <span className="text-xs text-gray-500 mt-0.5">{item.description}</span>
      </div>
      <Button
        icon={
          isItemOpen ? (
            <ChevronUp className="text-indigo-500" />
          ) : (
            <ChevronDown className="text-indigo-500" />
          )
        }
        onClick={(e) => {
          e.preventDefault();
          setIsItemOpen(() => !isItemOpen);
        }}
        className="bg-transparent hover:bg-transparent justify-end p-0 ml-auto mr-0"
      />
    </div>
    <div
      className={`pl-3 transition-all duration-400 ease-in-out overflow-hidden bg-white rounded-md ${
        isItemOpen ? "max-h-full opacity-100 my-3" : "max-h-0 opacity-0:"
      }`}
    >
      Test
    </div>
    </>
    
  );
};

interface CollapsibleCardProps {
  data: Medication[]
  flag: React.ReactElement;
  title: string;
  className?: string;
  onToggle?: (isOpen: boolean) => void;
  defaultOpen?: boolean;
}

const CollapsibleCard: React.FC<CollapsibleCardProps> = ({
  data,
  flag,
  title,
  className,
  onToggle,
  defaultOpen,
}) => {
  const [isOpen, setIsOpen] = useState(!!defaultOpen);

  return (
    <div
      className={twMerge(`flex flex-col w-full rounded-md border border-l-4 border-indigo-300 px-4 py-3 bg-indigo-50`, className)}
    >
      <div
        onClick={(e) => {
          e.preventDefault();
          if (onToggle) onToggle(isOpen);
          setIsOpen(() => !isOpen);
        }}
        className="flex w-full cursor-pointer items-center"
      >
        <div className="flex items-center gap-2">
          <div className="w-fit">{flag}</div>
          <div>{title}</div>
        </div>
        <Button
          icon={
            isOpen ? (
              <ChevronUp className="text-indigo-500" />
            ) : (
              <ChevronDown className="text-indigo-500" />
            )
          }
          onClick={(e) => {
            e.preventDefault();
            setIsOpen(() => !isOpen);
          }}
          className="bg-transparent hover:bg-transparent justify-end p-0 ml-auto mr-0"
        />
      </div>
      <div
        className={`pl-1 transition-all duration-400 ease-in-out overflow-hidden bg-white rounded-md ${
          isOpen ? "max-h-full opacity-100 mt-3" : "max-h-0 opacity-0:"
        }`}
      >
        {data.map((item) => (
          <CollapsibleItem
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </div>
  );
};

export { CollapsibleCard, CollapsibleItem };
