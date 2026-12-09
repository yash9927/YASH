import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

import { manpowerServices } from "../../data/siteData";

const ManpowerServices = () => {
  return (
    <section
      id="manpower-services"
      className="
        relative
        overflow-hidden
        bg-white
        py-16
        sm:py-18
        md:py-20
        lg:py-24
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1500px]
          px-4
          sm:px-6
          md:px-8
          lg:px-10
        "
      >
        <div
          className="
            grid
            gap-12

            lg:grid-cols-[0.8fr_1.2fr]
            lg:gap-14

            xl:grid-cols-[0.75fr_1.25fr]
            xl:gap-18
          "
        >
          {/* ===================================================== */}
          {/* LEFT COLUMN */}
          {/* ===================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-[110px] lg:self-start"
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
                Facility & Operations
              </span>
            </div>

            <h2
              className="
                mt-4
                max-w-[450px]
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
              Manpower Services
            </h2>

            <p
              className="
                mt-5
                max-w-[450px]
                text-[13px]
                font-medium
                leading-6
                text-[#66758A]

                sm:text-[14px]
                sm:leading-7

                md:text-[15px]
              "
            >
              Beyond security, we provide skilled and semi-skilled manpower
              solutions tailored to various industries, helping businesses
              operate smoothly and efficiently.
            </p>

            {/* Small Visual Stat */}

            <div
              className="
                mt-7
                grid
                max-w-[400px]
                grid-cols-2
                overflow-hidden
                rounded-2xl
                border
                border-[#E5EBF2]
                bg-[#F7FAFC]
              "
            >
              <div className="p-4 sm:p-5">
                <Users className="h-5 w-5 text-[#169DD7]" />

                <div className="mt-3 text-[22px] font-extrabold text-[#081426]">
                  21+
                </div>

                <div className="mt-1 text-[8px] font-bold uppercase tracking-[0.13em] text-[#8894A5]">
                  Expert Staff
                </div>
              </div>

              <div className="border-l border-[#E5EBF2] p-4 sm:p-5">
                <BriefcaseBusiness className="h-5 w-5 text-[#169DD7]" />

                <div className="mt-3 text-[22px] font-extrabold text-[#081426]">
                  6
                </div>

                <div className="mt-1 text-[8px] font-bold uppercase tracking-[0.13em] text-[#8894A5]">
                  Core Services
                </div>
              </div>
            </div>

            <Link
              to="/services"
              className="
                group
                mt-7
                inline-flex
                min-h-[48px]
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-[#081426]
                px-5
                text-[12px]
                font-bold
                text-white
                transition-all
                duration-300

                hover:bg-[#169DD7]
              "
            >
              View All Manpower Solutions

              <ArrowRight
                className="
                  h-3.5
                  w-3.5
                  transition-transform
                  duration-300

                  group-hover:translate-x-1
                "
              />
            </Link>
          </motion.div>

          {/* ===================================================== */}
          {/* RIGHT SERVICE LIST */}
          {/* ===================================================== */}

          <div className="flex flex-col border-t border-[#E5EBF2]">
            {manpowerServices.map((service, idx) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.045,
                }}
              >
                <Link
                  to="/services"
                  className="
                    group
                    relative
                    flex
                    min-h-[92px]
                    items-center
                    justify-between
                    gap-4
                    border-b
                    border-[#E5EBF2]
                    px-1
                    py-5
                    transition-all
                    duration-300

                    hover:px-4
                    hover:bg-[#F7FAFC]

                    sm:min-h-[100px]
                    sm:py-6

                    md:px-2
                    md:hover:px-5
                  "
                >
                  {/* Left */}

                  <div
                    className="
                      flex
                      min-w-0
                      items-center
                      gap-4

                      sm:gap-5
                      md:gap-6
                    "
                  >
                    <span
                      className="
                        w-8
                        shrink-0
                        text-[11px]
                        font-extrabold
                        tracking-[0.08em]
                        text-[#A1ADBA]
                        transition-colors

                        group-hover:text-[#169DD7]

                        sm:text-[12px]
                      "
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <h3
                      className="
                        text-[16px]
                        font-bold
                        leading-[1.25]
                        text-[#081426]
                        transition-colors

                        group-hover:text-[#169DD7]

                        sm:text-[18px]
                        md:text-[20px]
                        lg:text-[21px]
                      "
                    >
                      {service}
                    </h3>
                  </div>

                  {/* Arrow */}

                  <div
                    className="
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-[#E5EBF2]
                      bg-white
                      text-[#081426]
                      transition-all
                      duration-300

                      group-hover:border-[#169DD7]
                      group-hover:bg-[#169DD7]
                      group-hover:text-white

                      sm:h-11
                      sm:w-11
                    "
                  >
                    <ArrowUpRight
                      className="
                        h-4
                        w-4
                        transition-transform
                        duration-300

                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </div>

                  {/* subtle hover accent */}

                  <div
                    className="
                      absolute
                      left-0
                      top-1/2
                      h-0
                      w-[3px]
                      -translate-y-1/2
                      rounded-full
                      bg-[#169DD7]
                      transition-all
                      duration-300

                      group-hover:h-8
                    "
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManpowerServices;