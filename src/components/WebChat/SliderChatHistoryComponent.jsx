import { useEffect, useState } from 'react';
import { MdKeyboardArrowDown } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import { FiSidebar } from "react-icons/fi";
import { motion } from 'framer-motion';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { BsChatSquareDotsFill } from "react-icons/bs";
import { RiSearch2Line } from "react-icons/ri";
import { MdDelete } from "react-icons/md";


function ChatHistoryContainer({ title, id, selectItem, DeleteHistoryMessageHandler }) {

    return (
        <div className='bg-gray-50 flex items-center  justify-between px-1 py-[5px] rounded-md my-1 cursor-pointer'>
            <div className='flex items-center ml-2'>
                <BsChatSquareDotsFill className='text-quantchat w-3 h-3' />
                <span className='text-[10px] ml-2 font-semibold text-gray-700 hover:text-gray-900'>{title}</span>
            </div>

            <div id="delete-item">
                <div
                    onClick={() => DeleteHistoryMessageHandler(id)}
                    className='hover:bg-gray-200 cursor-pointer rounded-full h-6 w-6 flex items-center justify-center '>
                    <MdDelete className='w-4 h-4 text-gray-400 hover:text-gray-900' />
                </div>
            </div>
        </div>
    )
}


function SliderChatHistoryComponent({ chatHistoryData, DeleteHistoryMessageHandler }) {

    const [isSideActive, setIsSideActive] = useState(false);
    const [openChat, setOpenChat] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [searchChat, setSearchChat] = useState("");



    const OpenCloseSliderHandle = () => {
        setIsSideActive(!isSideActive);
    }




    const SearchData = chatHistoryData.filter((item) => {
        return item?.title.toLowerCase().includes(searchChat.toLowerCase())
    })



    useEffect(() => {
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false);
        }, 2000)
    }, [searchChat])


    return (
        <div
            id='chat-side-view'
            className={(isSideActive ? `w-56 ChatSideSliderClose pl-3  bg-white ` : `w-16 ChatSideSliderOpen bg-quantchat  `) + 'z-20 p-1 h-screen border-r fixed border-gray-100 '}

        >
            <div id="button-slider"
                className={(isSideActive ? `justify-end ` : `justify-center `) + " flex items-center w-full"}
            >
                <div
                    onClick={() => OpenCloseSliderHandle()}
                    className='rounded-lg w-8 h-8 flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] cursor-e-resize'>
                    <FiSidebar className={(isSideActive ? 'text-quantchat' : ' text-white ') + ' w-5 h-5'} />
                </div>
            </div>
            <div
                id='chats-history-con'
                className={(!isSideActive ? ' justify-center  ' : 'justify-start') + ' flex items-center my-3 w-full'}
            >
                {!isSideActive ?
                    <RiSearch2Line className='w-5 h-5 text-white' />
                    :

                    <motion.div
                        initial={{ opacity: 0.1, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className='search-con w-full my-2 text-black'>
                        <div className='p-1 search-input-con bg-transparent flex items-center h-8 rounded-md w-full border-2 '>
                            <RiSearch2Line />
                            <input
                                onChange={(e) => setSearchChat(e.target.value)}
                                placeholder='Search chats'
                                className='bg-transparent outline-0 w-[90%] text-[11px] pl-3 placeholder:text-gray-400 font-semibold' />
                        </div>
                    </motion.div>

                }

            </div>


            <div
                id='chats-history-con'
                className={(!isSideActive ? ' justify-center  ' : 'justify-start') + ' flex items-center my-6 w-full'}
            >
                {!isSideActive
                    ? //<HiMiniChatBubbleLeftRight className='text-quantchat w-5 h-5 ' />
                    <img
                        src='/logo.png'
                        className='w-5 h-5 rounded-full fade-in'
                        alt='quantrail-logo'
                    />
                    :
                    <div className='flex flex-col items-center w-full '>

                        <div
                            className={(isSideActive ? `fade-in ` : `fade-out `) + ' flex items-center w-full pb-1 cursor-pointer'}
                            id="chat-id"
                            onClick={() => setOpenChat(!openChat)}
                        >
                            {/* <HiMiniChatBubbleLeftRight className='text-quantchat w-5 h-5' /> */}
                            <img
                                src='/logo.png'
                                className='w-5 h-5 rounded-full'
                                alt='quantrail-logo'
                            />
                            <h5 className='text-[13px] font-semibold text-black ml-2 flex items-center '>Chats
                                {openChat ? <MdKeyboardArrowDown /> : <MdKeyboardArrowRight />}
                            </h5>
                        </div>

                        <div className='w-full fade-in  my-3'>
                            {isLoading ?

                                <SkeletonTheme baseColor="lightgray" highlightColor="gray" >
                                    <Skeleton count={5} className='h-4 opacity-70' />
                                </SkeletonTheme> :

                                (SearchData.length > 0 ?
                                    SearchData.map((chat) => {
                                        return (
                                            <ChatHistoryContainer
                                                key={chat.id}
                                                id={chat.id}
                                                title={chat.title}
                                                DeleteHistoryMessageHandler={DeleteHistoryMessageHandler} />
                                        )
                                    }) :
                                    <div className='text-xs text-gray-500 font-semibold'>No Results</div>)

                            }



                        </div>
                    </div>}


            </div>




        </div>
    )
}

export default SliderChatHistoryComponent
