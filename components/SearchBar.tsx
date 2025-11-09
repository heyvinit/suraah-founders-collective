"use client";

import { Member } from "@/lib/members";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { getCityColor } from "@/lib/cityConfig";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  members: Member[];
  onSelectMember: (member: Member) => void;
}

export function SearchBar({ members, onSelectMember }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const results = members.filter(
        (member) =>
          member.name.toLowerCase().includes(query) ||
          member.city.toLowerCase().includes(query) ||
          member.profession.toLowerCase().includes(query) ||
          member.interests.some((interest) =>
            interest.toLowerCase().includes(query)
          )
      );
      setFilteredMembers(results.slice(0, 8)); // Limit to 8 results
      setIsOpen(true);
    } else {
      setFilteredMembers([]);
      setIsOpen(false);
    }
  }, [searchQuery, members]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectMember = (member: Member) => {
    onSelectMember(member);
    setSearchQuery("");
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search founders by name, city, or interests..."
          className="pl-10 bg-white/90 backdrop-blur-sm"
        />
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isOpen && filteredMembers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50"
          >
            <div className="max-h-96 overflow-y-auto">
              {filteredMembers.map((member, index) => (
                <motion.button
                  key={member.id}
                  onClick={() => handleSelectMember(member)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100 last:border-b-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: getCityColor(member.city) }}
                  >
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate text-sm">
                      {member.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: getCityColor(member.city) }}
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {member.city}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
            {filteredMembers.length === 8 && (
              <div className="p-2 bg-gray-50 text-center text-xs text-gray-500">
                Showing top 8 results
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* No Results */}
      <AnimatePresence>
        {isOpen && searchQuery && filteredMembers.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 p-4 text-center text-sm text-gray-500"
          >
            No founders found matching &quot;{searchQuery}&quot;
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
