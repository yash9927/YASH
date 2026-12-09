import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Crosshair,
  UserRoundCheck,
  Users,
  Building2,
  Landmark,
} from "lucide-react";

import { securityServices } from "../../data/siteData";

const serviceIcons = [
  ShieldCheck,
  Crosshair,
  UserRoundCheck,
  Users,
  Building2,
  Landmark,
];

const SecurityServices = () => {
  return (
    <section
      id="security-services"
      className="
        relative
        overflow-hidden
        bg-[#F7FAFC]
        py-16
        sm:py-18
        md:py-20
        lg:py-24
      "
    >
      {/* Subtle Background Pattern */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-40
          [background-image:radial-gradient(circle_at_1px_1px,rgba(15,52,87,0.05)_1px,transparent_0)]
          [background-size:30px_30px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1500px]
          px-4
          sm:px-6
          md:px-8
          lg:px-10
        "
      >
        {/* ===================================================== */}
        {/* HEADER */}
        {/* ===================================================== */}

        <div
          className="
            mb-10
            flex
            flex-col
            gap-6

            md:mb-12
            md:flex-row
            md:items-end
            md:justify-between
          "
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-[650px]"
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#169DD7]" />

              <span
                className="
                  text-[10px]
                  font-extrabold
                  uppercase
                  tracking-[0.18em]
                  text-[#169DD7]

                  sm:text-[11px]
                "
              >
                What We Do
              </span>
            </div>

            <h2
              className="
                mt-4
                text-[30px]
                font-extrabold
                leading-[1.08]
                tracking-[-0.035em]
                text-[#081426]

                sm:text-[34px]
                md:text-[38px]
                lg:text-[42px]
              "
            >
              Security Services
            </h2>

            <p
              className="
                mt-4
                max-w-[590px]
                text-[13px]
                font-medium
                leading-6
                text-[#66758A]

                sm:text-[14px]
                md:text-[15px]
              "
            >
              Professional security solutions designed to protect people,
              properties, businesses, and institutions with reliability and
              discipline.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden md:block"
          >
            <Link
              to="/services"
              className="
                group
                inline-flex
                items-center
                gap-2
                text-[13px]
                font-bold
                text-[#081426]
                transition-colors
                duration-200

                hover:text-[#169DD7]
              "
            >
              View All Security Services

              <ArrowRight
                className="
                  h-4
                  w-4
                  transition-transform
                  duration-200

                  group-hover:translate-x-1
                "
              />
            </Link>
          </motion.div>
        </div>

        {/* ===================================================== */}
        {/* SERVICE GRID */}
        {/* ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-4

            sm:grid-cols-2

            lg:grid-cols-3
            lg:gap-5
          "
        >
          {securityServices.map((service, idx) => {
            const Icon = serviceIcons[idx] || ShieldCheck;

            return (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                }}
              >
                <Link
                  to="/services"
                  className="
                    group
                    relative
                    flex
                    min-h-[205px]
                    h-full
                    flex-col
                    overflow-hidden
                    rounded-[18px]
                    border
                    border-[#E5EBF2]
                    bg-white
                    p-5
                    transition-all
                    duration-300

                    hover:-translate-y-1
                    hover:border-[#B9D9E8]
                    hover:shadow-[0_14px_38px_rgba(15,23,42,0.08)]

                    sm:min-h-[215px]
                    sm:p-6
                  "
                >
                  {/* Card Top */}

                  <div className="flex items-start justify-between">
                    <div
                      className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-[#EDF8FC]
                        text-[#169DD7]
                        transition-all
                        duration-300

                        group-hover:bg-[#169DD7]
                        group-hover:text-white
                      "
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>

                    <span
                      className="
                        text-[28px]
                        font-extrabold
                        leading-none
                        text-[#EDF2F6]
                        transition-colors
                        duration-300

                        group-hover:text-[#DCEBF2]
                      "
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Card Content */}

                  <div className="mt-auto pt-9">
                    <h3
                      className="
                        max-w-[260px]
                        text-[17px]
                        font-bold
                        leading-[1.3]
                        text-[#081426]
                        transition-colors
                        duration-300

                        sm:text-[18px]

                        group-hover:text-[#169DD7]
                      "
                    >
                      {service}
                    </h3>

                    <div
                      className="
                        mt-5
                        flex
                        items-center
                        gap-2
                        text-[11px]
                        font-bold
                        uppercase
                        tracking-[0.1em]
                        text-[#64748B]
                        transition-colors
                        duration-300

                        group-hover:text-[#169DD7]
                      "
                    >
                      Explore Service

                      <ArrowRight
                        className="
                          h-3.5
                          w-3.5
                          transition-transform
                          duration-300

                          group-hover:translate-x-1
                        "
                      />
                    </div>
                  </div>

                  {/* Hover Bottom Accent */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      h-[3px]
                      w-full
                      origin-left
                      scale-x-0
                      bg-[#169DD7]
                      transition-transform
                      duration-300

                      group-hover:scale-x-100
                    "
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Button */}

        <div className="mt-8 flex justify-center md:hidden">
          <Link
            to="/services"
            className="
              group
              inline-flex
              min-h-[48px]
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-white
              px-5
              text-[12px]
              font-bold
              text-[#081426]
            "
          >
            View All Security Services

            <ArrowRight
              className="
                h-3.5
                w-3.5
                transition-transform

                group-hover:translate-x-1
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SecurityServices;