import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import { Fab, Stack, TextField } from "@mui/material";
import styled from "styled-components";
import LoginIcon from "@mui/icons-material/Login";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  paper: {
    backgroundColor: theme.palette.background.paper,
    border: "2px solid #000",
    boxShadow: theme.shadows[5],
    padding: theme.spacing(2, 2, 2),
  },
}));

const ModalImg = styled.img`
  width: 62%;
  height: 100%;
  border-radius: 10px;
  background: #000;
  margin-top: 9px;
  margin-left: 10px;
`;

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const classes = useStyles();

  const [memmberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMmberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/

  const handleUsersname = (e: T) => {
    console.log(e.target.value);
    setMemberNick(e.target.value);
  };

  const handlePhone = (e: T) => {
    console.log(e.target.value);
    setMmberPhone(e.target.value);
  };

  const handlePassword = (e: T) => {
    console.log(e.target.value);
    setMemberPassword(e.target.value);
  };

  const handleSignupKeyDown = (e: T) => {
    if (e.key === "Enter") handleSignupRequest().then();
  };

  const handleLoginKeyDown = (e: T) => {
    if (e.key === "Enter") handleLoginRequest().then();
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill =
        memmberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memmberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);
      // Saving Authenticate User
      setAuthMember(result);
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memmberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memmberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);

      // Saving Authenticate User
      setAuthMember(result);
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={signupOpen}>
          <Stack
            className={`${classes.paper} signup-paper`}
            direction={"column"}
          >
            <h2 className="signup-title">Signup Form</h2>
            <p className="signup-sub">Join the PetMan family</p>

            <TextField
              className="signup-field"
              id="signup-username"
              label="username"
              variant="outlined"
              onChange={handleUsersname}
            />
            <TextField
              className="signup-field"
              id="signup-phone"
              label="phone number"
              variant="outlined"
              onChange={handlePhone}
            />
            <TextField
              className="signup-field"
              id="signup-password"
              label="password"
              type="password"
              variant="outlined"
              onChange={handlePassword}
              onKeyDown={handleSignupKeyDown}
            />

            <Fab
              className="signup-fab"
              variant="extended"
              onClick={handleSignupRequest}
            >
              <LoginIcon sx={{ mr: 1 }} />
              Signup
            </Fab>
          </Stack>
        </Fade>
      </Modal>

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        className={classes.modal}
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={loginOpen}>
          <Stack
            className={`${classes.paper} signup-paper`}
            direction={"column"}
          >
            <h2 className="signup-title">Login Form</h2>
            <p className="signup-sub">Welcome back to PetMan</p>

            <TextField
              className="signup-field"
              id="login-username"
              label="username"
              variant="outlined"
              onChange={handleUsersname}
            />
            <TextField
              className="signup-field"
              id="login-password"
              label="password"
              variant="outlined"
              type="password"
              onChange={handlePassword}
              onKeyDown={handleLoginKeyDown}
            />

            <Fab
              className="signup-fab"
              variant="extended"
              onClick={handleLoginRequest}
            >
              <LoginIcon sx={{ mr: 1 }} />
              Login
            </Fab>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
