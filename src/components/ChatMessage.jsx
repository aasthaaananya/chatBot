import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/profileImage.png';

export function ChatMessage(props) {
  const message = props.message

  if (props.sender === "User") {
    return (
      <div className={props.sender === 'User' ? 'chat-message user-message' : 'chat-message chatbot-message'}>
        {message}
        <img
          src={UserProfileImage}
          alt="User"
          width="50"
          height="50"
        />
      </div>
    )
  } else {
    return (
      <div className={props.sender === 'User' ? 'chat-message user-message' : 'chat-message chatbot-message'}>
        {message}
        <img
          src={RobotProfileImage}
          alt="Chatbot"
          width="50"
          height="50"
        />
      </div>
    )
  }
}