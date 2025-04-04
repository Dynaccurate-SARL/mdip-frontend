"use client";
import React, { useEffect, useId, useState } from "react";
import {
  Control,
  Controller,
  FieldValues,
  RegisterOptions,
} from "react-hook-form";
import Select, { StylesConfig } from "react-select";
import { z } from "zod";

interface SelectOption {
  label: string;
  value: string;
}

export function selectOptionZodSchema(params?: z.RawCreateParams) {
  return z.object(
    {
      label: z.string(),
      value: z.string(),
    },
    params
  );
}

interface CreatableSelectProps<TFieldValues extends FieldValues, TOptions> {
  id?: string;
  label: string;
  description?: string;
  name: string;
  control: Control<TFieldValues>;
  rules?:
    | Omit<
        RegisterOptions<FieldValues, string>,
        "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs"
      >
    | undefined;
  helper?: string;
  disabled?: boolean;
  options: TOptions[];
  defaultValue?: TOptions;
  isMulti?: boolean;
  onBlur?: () => void;
  isClearable?: boolean;
  onClear?: () => void;
  placeholder?: string;
  minLabel?: boolean;
}

export default function SelectHookForm<
  TFieldValues extends FieldValues,
  TOptions extends SelectOption = SelectOption
>({
  label,
  name,
  control,
  rules,
  helper,
  disabled,
  ...props
}: CreatableSelectProps<TFieldValues, TOptions>) {
  const id = useId();

  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState<TOptions[]>(props.options || []);

  useEffect(() => {
    setOptions(props.options || []);
  }, [props.options]);


  const styles: StylesConfig<TOptions> = {
    control: (baseStyles, state) => ({
      ...baseStyles,
      backgroundColor: "#EEF2FF",
      borderColor: state.isFocused ? "#4F46E5" : baseStyles.borderColor, 
      boxShadow: state.isFocused ? "0 0 0 1px #4F46E5" : baseStyles.boxShadow, 
      "&:hover": {
        borderColor: "#4F46E5",
      },
    }),
    menu: (baseStyles) => ({
      ...baseStyles,
      backgroundColor: "",
    }),
  };

  const classNames = {
    control: () =>
      helper
        ? "border border-red-600 rounded bg-indigo-50"
        : "border border-gray-300 rounded bg-indigo-50",
    menu: () => "bg-indigo-50",
  };

  return (
    <div className="flex flex-col w-full">
      <label
        htmlFor={id}
        className={`block leading-4 ${props.minLabel ? 'text-sm' : 'text-md'} text-gray-900 pb-2`}
      >
        {label}
      </label>
      {props.description && <p className="text-sm mb-2">{props.description}</p>}

      <Controller
        name={name}
        control={control as unknown as Control<FieldValues>}
        defaultValue={props.defaultValue || (props.isMulti ? [] : undefined)}
        rules={rules}
        render={({ field }) =>
            <Select
              id={id}
              {...field}
              isMulti={!!props.isMulti}
              options={options}
              styles={styles}
              classNames={classNames}
              isDisabled={disabled}
              placeholder={props.placeholder}
              onBlur={props.onBlur}
              isClearable={props.isClearable}
              onChange={(value: TOptions | null) => {
                // field.onChange(value === null ? undefined : value);
                if (props.onClear && value === null) {
                  field.onChange(value);
                  props.onClear();
                } else {
                  field.onChange(value);
                }
              }}
            />
        }
      />

      <p className="block mb-2 text-sm font-medium text-red-500">{helper}</p>
    </div>
  );
}
