import RobotProfileImage from '../assets/images/robot.png';
import UserProfileImage from '../assets/images/user.png';
import './ChatMessage.css';
import dayjs from 'dayjs';

export function ChatMessage({ message, sender, time }) {
    //const message = props.message;
    // const sender = props.sender;
    //const {message,sender} =props; //shortcut(destructuring)

    /* if (sender === 'robot') {
        return (
            <div>
                <img src="images/robot.png" width="50" />
                {message}
  
  
            </div>
        )
    }*/

    return (
        <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-robot'}>
            {sender === 'robot' &&
                (<img src={RobotProfileImage} className="chat-message-porfile" />)
            }
            <div className="chat-message-text" >

                {message}
                {time && (
                    <div className='chat-message-time'>
                        {dayjs(time).format('h:mma')}
                    </div>

                )}
            </div>
            {sender === 'user' &&
                (<img src={UserProfileImage} className="chat-message-porfile" />)

            }



        </div>
    )
}