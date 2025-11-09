"use client";

import { Member } from "@/lib/members";
import { motion } from "framer-motion";
import { getCityColor } from "@/lib/cityConfig";

interface MemberDotProps {
  member: Member;
  onClick: () => void;
}

export function MemberDot({ member, onClick }: MemberDotProps) {
  const cityColor = getCityColor(member.city);

  return (
    <motion.button
      className="absolute w-5 h-5 rounded-full cursor-pointer shadow-lg ring-2 ring-white hover:ring-4 transition-all group"
      style={{
        left: `${member.x}%`,
        top: `${member.y}%`,
        backgroundColor: cityColor,
        transform: "translate(-50%, -50%)",
      }}
      onClick={onClick}
      whileHover={{ scale: 1.6 }}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: Math.random() * 0.5,
      }}
      aria-label={`View ${member.name}'s profile`}
    >
      {/* Tooltip on hover */}
      <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
        {member.name}
      </span>
    </motion.button>
  );
}
