import { createBrowserRouter } from "react-router";
import { MobileShell } from "./components/MobileShell";
import { HomeScreen } from "./components/screens/HomeScreen";
import { TransferScreen } from "./components/screens/TransferScreen";
import { RewardsScreen } from "./components/screens/RewardsScreen";
import { RewardDetailScreen } from "./components/screens/RewardDetailScreen";
import { GamesScreen } from "./components/screens/GamesScreen";
import { MoreScreen } from "./components/screens/MoreScreen";
import { CardsScreen } from "./components/screens/CardsScreen";
import { ChitFundScreen } from "./components/screens/ChitFundScreen";
import { ChitFundGroupScreen } from "./components/screens/ChitFundGroupScreen";
import { CreateGroupScreen } from "./components/screens/CreateGroupScreen";
import { SupportScreen } from "./components/screens/SupportScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { TransactionHistoryScreen } from "./components/screens/TransactionHistoryScreen";
import { SaveInvestScreen } from "./components/screens/SaveInvestScreen";
import { InvestScreen } from "./components/screens/InvestScreen";
import { WhatsAppBankingScreen } from "./components/screens/WhatsAppBankingScreen";
import { AirtimeDataScreen } from "./components/screens/AirtimeDataScreen";
import { BillsScreen } from "./components/screens/BillsScreen";
import { GuidelinesScreen } from "./components/screens/GuidelinesScreen";
import { AiChatScreen } from "./components/screens/AiChatScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MobileShell,
    children: [
      { index: true, Component: HomeScreen },
      { path: "transfers", Component: TransferScreen },
      { path: "rewards", Component: RewardsScreen },
      { path: "rewards/:slug", Component: RewardDetailScreen },
      { path: "games", Component: GamesScreen },
      { path: "more", Component: MoreScreen },
      { path: "cards", Component: CardsScreen },
      { path: "chit-fund", Component: ChitFundScreen },
      { path: "chit-fund/new", Component: CreateGroupScreen },
      { path: "chit-fund/:groupId", Component: ChitFundGroupScreen },
      { path: "support", Component: SupportScreen },
      { path: "profile", Component: ProfileScreen },
      { path: "history", Component: TransactionHistoryScreen },
      { path: "save", Component: SaveInvestScreen },
      { path: "invest", Component: InvestScreen },
      { path: "whatsapp", Component: WhatsAppBankingScreen },
      { path: "airtime", Component: AirtimeDataScreen },
      { path: "data",    Component: AirtimeDataScreen },
      { path: "bills",   Component: BillsScreen },
      { path: "guidelines", Component: GuidelinesScreen },
      { path: "ai-chat",   Component: AiChatScreen },
    ],
  },
]);