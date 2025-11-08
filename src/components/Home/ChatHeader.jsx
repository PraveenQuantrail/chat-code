import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiDatabase, FiRefreshCw } from "react-icons/fi";
import { FaCircle } from "react-icons/fa";
import { MdKey, MdAutoDelete } from "react-icons/md";
import { TbLoader3 } from "react-icons/tb";
import ViewSelectedDBInfo from "./ViewSelectedDBInfo";

const statusColors = {
  Connected: "text-green-500",
  Disconnected: "text-red-500",
};

const statusVariants = {
  hidden: { opacity: 0, x: -10, scale: 0.95 },
  visible: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: -10, scale: 0.95 },
};

const containerVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.18,
      ease: "easeIn",
    },
  },
};

const ChatHeader = ({
  selectedDb,
  databases,
  dbLoading,
  onDbSelect,
  onClearDb,
  showStatus,
  dbStatus,
  checkingDbStatus,
  onRefreshStatus,
  selectedDbDetails,
  schemaData,
  fetchSchemaData,
  showDBInfo,
  setShowDBInfo,
  onGenerateSession,
  onDeleteSessionId,
  IsSessionGenerated,
  IsDBConnected,
  loadingFastAPI,
}) => {
  const handleShowDBInfo = async () => {
    if (dbStatus === "Connected") {
      // ensure schema is fetched before showing the DB info panel
      if (typeof fetchSchemaData === "function") {
        await fetchSchemaData();
      }
      if (typeof setShowDBInfo === "function") {
        setShowDBInfo(true);
      }
    }
  };

  return (
    <>
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex items-center">
            <FiDatabase className="text-xl text-[#5D3FD3]" />
          </div>

          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-200">
            <select
              value={selectedDb}
              onChange={onDbSelect}
              disabled={dbLoading}
              className="bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] focus:border-transparent rounded px-1 w-48 max-w-[180px] sm:max-w-none truncate"
              title={databases.find((d) => d.id === selectedDb)?.name || "Select Database"}
            >
              <option value="">Select Database</option>
              {databases.map((db) => (
                <option key={db.id} value={db.id}>
                  {db.name}
                </option>
              ))}
            </select>

            {selectedDb && (
              <motion.button
                onClick={onClearDb}
                className="ml-1 px-2 py-1 text-xs rounded bg-gray-200 border border-gray-300 hover:bg-gray-300 text-gray-700 transition"
                title="Clear selection"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear
              </motion.button>
            )}

            <AnimatePresence mode="wait">
              {selectedDb && showStatus && dbStatus && (
                <motion.div
                  key="status-container"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex items-center space-x-1 ml-2 overflow-hidden"
                >
                  <motion.div
                    variants={statusVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex items-center space-x-1"
                  >
                    <FaCircle className={`${statusColors[dbStatus]} text-xs`} />
                    <span className="text-xs text-gray-600 hidden sm:inline">{dbStatus}</span>
                    <motion.button
                      onClick={onRefreshStatus}
                      disabled={checkingDbStatus}
                      className="ml-1 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                      title="Refresh status"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FiRefreshCw className={checkingDbStatus ? "animate-spin" : ""} size={12} />
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Session Management */}
          <AnimatePresence>
            {selectedDb && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center space-x-2"
              >
                {IsSessionGenerated && IsSessionGenerated(Number(selectedDb)) ? (
                  <button
                    onClick={() => onDeleteSessionId(Number(selectedDb))}
                    className="hover:text-purple-800 transition text-[#5d3fd3] flex items-center justify-center cursor-pointer p-2 rounded-full hover:bg-gray-100"
                    title="Delete Session ID"
                  >
                    <MdAutoDelete className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={() => onGenerateSession(Number(selectedDb))}
                    disabled={!IsDBConnected(dbStatus) || loadingFastAPI}
                    className={`transition flex items-center justify-center p-2 rounded-full hover:bg-gray-100 ${IsDBConnected(dbStatus) ? "text-[#5d3fd3]" : "text-[#ddd4ff] cursor-not-allowed"}`}
                    title="Generate Session key"
                  >
                    {loadingFastAPI ? (
                      <TbLoader3 className="w-5 h-5 animate-spin" />
                    ) : (
                      <MdKey className="w-5 h-5" />
                    )}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* View DB Info Button */}
          <AnimatePresence>
            {selectedDb && dbStatus === "Connected" && (
              <motion.button
                key="db-info-button"
                onClick={handleShowDBInfo}
                className="bg-[#5D3FD3] text-white font-semibold py-2 px-4 rounded hover:bg-[#6d4fe4] transition duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-[#5D3FD3] focus:ring-offset-2 flex items-center space-x-2"
                title="View Database Information"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FiDatabase size={14} />
                <span>View DB Info</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Inline modal/panel for DB info - caller controls showDBInfo and selectedDbDetails */}
      <AnimatePresence>
        {showDBInfo && selectedDbDetails && (
          <ViewSelectedDBInfo
            connection={selectedDbDetails}
            schemaData={schemaData}
            onClose={() => setShowDBInfo(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatHeader;