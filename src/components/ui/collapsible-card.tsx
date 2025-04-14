"use client";
import React, { useState } from "react";
import Button from "./button2";
import { ChevronDown, ChevronUp } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { JSONTree } from 'react-json-tree';
import fakeJSON from "../../app/[lang]/(landing)/medication-search/fakeJSON.json"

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

  const theme = {
    scheme: 'monokai',
    author: 'wimer hazenberg (http://www.monokai.nl)',
    base00: '#FFFFFF', // background
    base02: '#49483e',
    base03: '#75715e',
    base04: '#a59f85',
    base05: '#f8f8f2',
    base06: '#f5f4f1',
    base07: '#f9f8f5',
    base08: '#f92672',
    base09: '#fd971f',
    base0A: '#f4bf75',
    base0B: '#0a0a0a', // value
    base0C: '#a1efe4',
    base0D: '#432dd7', // key
    base0E: '#ae81ff',
    base0F: '#cc6633',
  };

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
      <JSONTree data={fakeJSON.drug} theme={theme} invertTheme={false} />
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
