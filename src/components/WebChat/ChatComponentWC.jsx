import { motion } from "framer-motion"
import { useEffect, useState } from "react";
import { FiUser } from "react-icons/fi";
import BotMDComponent from "./BotMDComponent";
import { LuServerOff } from "react-icons/lu";
import { FaFaceSadTear } from "react-icons/fa6";
import { BiSolidError } from "react-icons/bi";


function ChatComponentWC({ chatMessage }) {


    function InvalidPromptError(message){
        return message.includes("I’m sorry, but I’m not sure what you’re asking.") ? true : false;
    }

    return (
        chatMessage.type === 'user' ?
            // chat component for user
            <div className='w-full flex items-center justify-end' id='user-chat fade-in'>
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}

                >
                    <div className="account-img w-full flex items-center justify-end mb-1" >
                        <div className="bg-quantchat p-1 rounded-full flex-shrink-0 ml-0 ">
                            <FiUser className="text-white" size={14} />
                        </div>
                    </div>
                    <div className="max-w-3xl px-4  py-3 rounded-lg shadow-sm text-sm bg-white  text-black rounded-tr-none relative" id="chat-body">
                        {chatMessage.question}
                    </div>

                </ motion.div>
            </div>
            :

            // chat component for bot
            <div className='w-full flex items-center justify-start' id='bot-chat'>
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}
                >
                    <div className="chat-bot-logo mb-1">
                        <img src="logo.png" className="w-5 h-5 rounded-full" />
                    </div>
                    {!chatMessage.isError.status && <div className="max-w-3xl px-4  py-3 rounded-lg shadow-sm text-sm bg-white  text-black rounded-tl-none relative" id="chat-body">
                        
                        {InvalidPromptError(chatMessage.message) ? <div>
                            <FaFaceSadTear /> {chatMessage.message}
                        </div> : <BotMDComponent message={chatMessage.message} />}
                        
                    </div>}

                    {chatMessage.isError.status && <div className="max-w-3xl px-4  py-3 rounded-lg shadow-sm text-sm bg-red-100 border-1 border-red-300  text-red-700 rounded-tl-none relative" id="chat-body">
                        <div className="error-title flex items-center">
                            <BiSolidError /> <span className="ml-2 font-semibold ">Error occurs while connecting.</span>
                        </div>
                        {chatMessage.isError.message === "ISE" &&
                            <div className="flex my-3 items-center">
                                    <LuServerOff /> <span className="ml-2 font-medium text-xs">Internal server error!</span>
                            </div>
                        }
                    </div>}

                </motion.div>
            </div>
    )
}

export default ChatComponentWC
