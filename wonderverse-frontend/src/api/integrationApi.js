import { getConnections } from "./connectApi";

import { getCulturalPassport } from "./stampApi";

import { getQuizHistory } from "./quizApi";

import { getJoyHistory } from "./joyApi";

import { getDaily } from "./joyExtrasApi";

import { getMyJournal } from "./journalApi";

import { getSavedCount } from "./bookmarkApi";

import {
  getCreativeHistory,
  getMyCreations,
  getCreativeJournal,
} from "./creativeApi";

// CONNECTION STATISTICS

export async function getConnectionStats() {

  const connections = await getConnections();

  const friends = connections.filter(
    item => item.status === "ACCEPTED"
  );

  const requests = connections.filter(
    item =>
      item.status === "PENDING" &&
      item.incoming
  );

  const unreadMessages = friends.reduce(
    (total, item) =>
      total + (Number(item.unreadMessages) || 0),
    0
  );

  return {

    friends,

    requests,

    unreadMessages,

    totalConnections: friends.length,

    pendingRequests: requests.length,

    totalNotifications:
      requests.length + unreadMessages,
  };
}

// ALL WORLD PROGRESS

export async function getWorldProgress() {

  const results = await Promise.allSettled([

    getCulturalPassport(),

    getQuizHistory(),

    getJoyHistory(),

    getDaily(),

    getMyJournal(),

    getSavedCount(),

    getCreativeHistory(),

    getMyCreations(),

    getCreativeJournal(),

  ]);

  const value = index =>

    results[index].status === "fulfilled"
      ? results[index].value
      : null;

  return {

    culturalPassport: value(0),

    quizHistory: value(1),

    joyHistory: value(2),

    dailyJoy: value(3),

    curiosityJournal: value(4),

    savedCount: value(5),

    creativeHistory: value(6),

    creations: value(7),

    creativeJournal: value(8),
  };
}