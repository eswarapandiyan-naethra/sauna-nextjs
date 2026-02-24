"use client";

import { useEffect, useState } from "react";
import { Facebook, Instagram, Youtube, Twitter, Linkedin } from "lucide-react";
import { getHomePageById } from "@/services/PageService";

export default function Announcement() {
  const [announcement, setAnnouncement] = useState<any>({});

  useEffect(() => {
    async function fetchAnnouncement() {
      try {
        const page = await getHomePageById(70168);
        const acf = page.acf || {};
        setAnnouncement(acf.announcement_bar || {});
      } catch (error) {
        console.error("Failed to load announcement", error);
      }
    }

    fetchAnnouncement();
  }, []);

  return (
    <div className="bg-green-700 text-white text-sm py-2 flex justify-between items-center px-4">
      <div className="flex space-x-4">
        {announcement["announcement-bar-facebook-Link"]?.url && (
          <a
            href={announcement["announcement-bar-facebook-Link"].url}
            target="_blank"
          >
            <Facebook size={18} className="hover:text-gray-300" />
          </a>
        )}
        {announcement["announcement-bar-insta-Link"]?.url && (
          <a
            href={announcement["announcement-bar-insta-Link"].url}
            target="_blank"
          >
            <Instagram size={18} className="hover:text-gray-300" />
          </a>
        )}
        {announcement["announcement-bar-youtube-Link"]?.url && (
          <a
            href={announcement["announcement-bar-youtube-Link"].url}
            target="_blank"
          >
            <Youtube size={18} className="hover:text-gray-300" />
          </a>
        )}
        {announcement["announcement-bar-x-link"]?.url && (
          <a href={announcement["announcement-bar-x-link"].url} target="_blank">
            <Twitter size={18} className="hover:text-gray-300" />
          </a>
        )}
        {announcement["announcement-bar-linkedIn-link"]?.url && (
          <a
            href={announcement["announcement-bar-linkedIn-link"].url}
            target="_blank"
          >
            <Linkedin size={18} className="hover:text-gray-300" />
          </a>
        )}
      </div>

      <div>{announcement["announcement-bar-content-link"]}</div>

      <div
        dangerouslySetInnerHTML={{
          __html: announcement["announcement-bar-phone"] || "",
        }}
      />
    </div>
  );
}
