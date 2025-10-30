import React,{useState,useEffect} from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery';
import {useTheme} from '@mui/material/styles';
import logo from '../assets/images/logo.png';
import './Navbar.css';

const navItems=['Product','Solutions','FAQ','Support'];

const Navbar=()=>{
  const theme=useTheme();
  const isMdUp=useMediaQuery(theme.breakpoints.up('md'));
  const [drawerOpen,setDrawerOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);

  const toggleDrawer=(open)=>()=>{setDrawerOpen(open)};

  useEffect(()=>{
    const handleScroll=()=>{
      if(window.scrollY>20){setScrolled(true)}
      else{setScrolled(false)}
    };
    window.addEventListener('scroll',handleScroll);
    return()=>window.removeEventListener('scroll',handleScroll);
  },[]);

  return(
    <AppBar position="fixed" elevation={scrolled?2:0} className={`nav-appbar ${scrolled?'scrolled':''}`}>
      <Container maxWidth="lg">
        <Toolbar className="nav-toolbar">
          {/* Logo */}
          <div className="nav-left">
            <img src={logo} alt="logo" className="nav-logo"/>
            <span className="brand-text">TobiAi</span>
          </div>

          {/* Desktop Links */}
          {isMdUp?(
            <nav className="nav-links">
              {navItems.map((item)=>(
                <Button key={item} className="nav-link" disableRipple>{item}</Button>
              ))}
            </nav>
          ):(
            <IconButton edge="start" aria-label="menu" onClick={toggleDrawer(true)}>
              <MenuIcon className="menu-icon"/>
            </IconButton>
          )}

          {/* CTA Buttons */}
          <div className="nav-right">
            <Button className="nav-cta" disableRipple>Pricing</Button>
            <Button variant="contained" className="download-cta">Download for Web</Button>
          </div>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{width:260}} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {navItems.map((text)=>(
              <ListItem button key={text}><ListItemText primary={text}/></ListItem>
            ))}
            <ListItem button><ListItemText primary="Pricing"/></ListItem>
            <ListItem button><ListItemText primary="Download for Web"/></ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
