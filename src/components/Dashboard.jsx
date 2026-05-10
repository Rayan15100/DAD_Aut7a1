import { AppBar, Container, Toolbar } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar >
                    <Grid container spacing={1} sx={{ width: '100%', alignItems: 'center' }} >
                        <Grid size={{xs:12, md:1, lg:1}}>        
                            <Link to={'/'} style={{textDecoration:'none', color:'white'}}>Inicio</Link>
                        </Grid>
                        <Grid size={{xs:12, md:1, lg:1}}>        
                            <Link to={'/gestos'} style={{textDecoration:'none', color:'white'}}>Gestos</Link>
                        </Grid>
                        <Grid size={{xs:12, md:2, lg:2}}>        
                            <Link to={'/vozej1'} style={{textDecoration:'none', color:'white'}}>Voz: básico</Link>
                        </Grid>
                        <Grid size={{xs:12, md:2, lg:2}}>        
                            <Link to={'/vozej2'} style={{textDecoration:'none', color:'white'}}>Voz: comandos</Link>
                        </Grid>
                        <Grid size={{xs:12, md:1, lg:1}}>        
                            <Link to={'/ar'} style={{textDecoration:'none', color:'white'}}>AR</Link>
                        </Grid>
                        <Grid size={{xs:12, md:2, lg:2}}>        
                            <Link to={'/arrayan'} style={{textDecoration:'none', color:'white'}}>AR Rayan</Link>
                        </Grid>
                        <Grid size={{xs:12, md:3, lg:3}}>        
                            <Link to={'/voztarea2'} style={{textDecoration:'none', color:'white', fontWeight: 'bold', backgroundColor: '#e91e63', padding: '5px 10px', borderRadius: '5px'}}>TAREA 2 VOZ</Link>
                        </Grid>
                    </Grid>
                </Toolbar >
            </Container>
        </AppBar>
    );
}

export default Dashboard;