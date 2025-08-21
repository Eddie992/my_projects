import React from 'react'
import './App.css'

function Tweet(){
  return (
    <div className='tweet'>
      <Avatar />
       <div className="content">
         <Author />
         <Message />
         <Time />
         <ReplyButton />
         <RetweetButton />
         <LikeButton />
         <MoreOptionsButton />
       </div>
    </div>
  )
}
function Avatar(){
  return(
    <img
      src ="https://www.gravatar.com/avatar/nothing"   
      className = "avatar"
      alt = "avatar"
    />

  );
}

function Author(){
  return(
    <span className = "author">
      <span className="name"> Your Name</span>
      <span className= "handle">@yourhandle</span>
    </span>
  );
}

function Message(){
  return(
    <div className="message">
      This is less than 140 characters.
    </div>
  )
}

const Time = () => <span className="time">2m ago</span>;

const ReplyButton = () => (
  <button className="reply-button">Reply</button>
);

const RetweetButton = () => <i className = "fa fa-retweet retweet-button"/>;

const LikeButton = () => <i className = "fa fa-heart like-button"/>;

const MoreOptionsButton = () => <i className = "fa fa-ellipsis-h more-options-button"/>;

function App() {
  return (
   <Tweet />
  )
}
  

export default App
