"use client"

import * as React from "react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { CalendarDays } from "lucide-react"

export function DatePicker() {
  const [date, setDate] = React.useState<Date>()

  return (
    <Field className="w-full min-w-0 ">
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              id="date-picker-simple"
              className="cursor-pointer w-full min-w-0 justify-between rounded-sm border-[#D2C6B2] bg-[#FAF6EE] text-left font-spline-mono text-[#231A12]"
            >
              <span className="truncate">
                {date ? format(date, "dd/MM/yyyy") : "Escolha uma data"}
              </span>
              <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
            </Button>
          }
        />
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            defaultMonth={date}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
