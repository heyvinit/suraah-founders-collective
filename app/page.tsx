"use client";

import { useState } from "react";
import { members, Member } from "@/lib/members";
import { MemberDot } from "@/components/MemberDot";
import { ProfileModal } from "@/components/ProfileModal";
import { SearchBar } from "@/components/SearchBar";
import { WorldMap } from "@/components/WorldMap";
import { motion } from "framer-motion";
import { getCityColor, getCityCoordinates } from "@/lib/cityConfig";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Marker } from "react-simple-maps";

export default function Home() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  // Create a function to get member coordinates with slight offsets for same city
  const getMemberCoordinates = (member: Member, index: number): [number, number] => {
    const cityCoords = getCityCoordinates(member.city);

    // Count how many members are in the same city before this one
    const sameCity = members.filter((m, i) => m.city === member.city && i < index).length;

    // Add small random offset for members in same city (max ±0.5 degrees)
    const angle = (sameCity / 10) * 2 * Math.PI;
    const radius = 0.3; // Small radius in degrees
    const offsetLong = Math.cos(angle) * radius;
    const offsetLat = Math.sin(angle) * radius;

    return [cityCoords.long + offsetLong, cityCoords.lat + offsetLat];
  };

  return (
    <main className="h-screen flex flex-col overflow-hidden bg-[#F8F6F3]">
      {/* Header */}
      <motion.header
        className="flex-shrink-0 py-4 px-6 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200 z-40"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold text-black">
              SURAAH Founders Collective
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {members.length} founders worldwide
            </p>
          </div>
          <div className="flex-1 max-w-xl">
            <SearchBar members={members} onSelectMember={setSelectedMember} />
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Map Container */}
      <div className="flex-1 relative">
        <WorldMap>
          {members.map((member, index) => {
            const coordinates = getMemberCoordinates(member, index);
            return (
              <Marker key={member.id} coordinates={coordinates}>
                <g
                  className="cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => setSelectedMember(member)}
                >
                  <circle
                    r={5}
                    fill={getCityColor(member.city)}
                    stroke="white"
                    strokeWidth={2}
                    style={{
                      filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
                    }}
                  />
                  <title>{member.name}</title>
                </g>
              </Marker>
            );
          })}
        </WorldMap>

        {/* Legend */}
        <Card className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 max-w-sm shadow-xl">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Geographic Distribution
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              {
                city: "Bangalore",
                count: members.filter((m) => m.city === "Bangalore").length,
              },
              {
                city: "Mumbai",
                count: members.filter((m) => m.city === "Mumbai").length,
              },
              {
                city: "Delhi",
                count: members.filter((m) => m.city === "Delhi").length,
              },
              {
                city: "Singapore",
                count: members.filter((m) => m.city === "Singapore").length,
              },
              {
                city: "Others",
                count: members.filter(
                  (m) =>
                    !["Bangalore", "Mumbai", "Delhi", "Singapore"].includes(
                      m.city
                    )
                ).length,
              },
            ]
              .filter((item) => item.count > 0)
              .slice(0, 6)
              .map((item) => {
                const color =
                  item.city === "Others" ? "#94A3B8" : getCityColor(item.city);
                return (
                  <div key={item.city} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full ring-1 ring-white shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-gray-700">
                      {item.city} ({item.count})
                    </span>
                  </div>
                );
              })}
          </div>
        </Card>

        {/* Instructions */}
        <motion.div
          className="absolute bottom-6 right-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <Badge className="bg-black text-white px-5 py-2.5 text-sm shadow-lg">
            Click dots to connect • Scroll to zoom • Drag to pan
          </Badge>
        </motion.div>
      </div>

      {/* Profile Modal */}
      {selectedMember && (
        <ProfileModal
          member={selectedMember}
          allMembers={members}
          onClose={() => setSelectedMember(null)}
          onMemberClick={setSelectedMember}
        />
      )}
    </main>
  );
}
