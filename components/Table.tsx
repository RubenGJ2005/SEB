import { Paper, Table, TableRow, TableCell, TableBody, TableHead, Dialog, DialogContent, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import styles from '@/app/styles/Home.module.css';
import { useState } from 'react';
import Image from 'next/image';
import Loading from '@/app/assets/Loading_icon.gif'

type BookRow = {
  imagen?: string;
  titulo: string;
  autores: string[];
  editorial: string;
  anio?: number | null;
  generos: string[];
  cantidad: number;
};

type selectedBooks = {
  src: string;
  alt: string;
}

export default function BookTable({ data }: { data: BookRow[] }) {
  //const [selectedBook, setSelectedBook] = useState(selected: selectedBooks)
  const [imagenAmpliada, setImagenAmpliada] =useState<string | null>(null);
  return (
    <>
    <Paper sx={{ height: '75vh', width: '75vw', overflow: 'scroll', marginTop:'0px', border: '2px solid rgba(104, 36, 68, 0.5)',borderRadius:'0px' }} className={styles.base}>
      <Table className="overflow-scroll " stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell variant='head'>{'Imagen'}</TableCell>
            <TableCell variant='head'>{`Título`}</TableCell>
            <TableCell variant='head'>{`Autor (es)`}</TableCell>
            <TableCell variant='head'>{`Editorial`}</TableCell>
            <TableCell variant='head'>{`Año`}</TableCell>
            <TableCell variant='head'>{`Géneros`}</TableCell>
            <TableCell variant='head'>{`Cantidad`}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item: BookRow, index: number) => (
            <TableRow key={index} className=' hover:bg-gray-100 hover:font-extrabold' sx={{borderbottom:'1px solid #682444'}}>
              <TableCell sx={{textWrap:'wrap', wordWrap: 'break-word'}}>
              <div className={styles.hoverContainer}>
                <Image 
                  src={`${item.imagen}`}
                  alt="xd"
                  width={90}
                  height={285}
                  onClick={() => setImagenAmpliada(item.imagen || '')}
                  style={{'borderRadius':'3px', cursor:'pointer'}}
                  placeholder="empty"
                />  
{/*                 <div className={styles.hoverImage}>
                  <Image 
                    src={`${item.imagen}`}
                    alt="xd"
                    width={800}
                    height={1900}
                    style={{'borderRadius':'3px'}}
                  />                
                </div> */}
              </div>  
              </TableCell>
              <TableCell sx={{textWrap:'wrap', wordWrap:'break-word'}}>{item.titulo}</TableCell>
              <TableCell sx={{textWrap:'wrap', wordWrap:'break-word'}}>{item.autores.join(', ')}</TableCell>
              <TableCell sx={{textWrap:'wrap', wordWrap:'break-word'}}>{item.editorial}</TableCell>
              <TableCell sx={{textWrap:'wrap', wordWrap:'break-word'}}>{item.anio}</TableCell>
              <TableCell sx={{textWrap:'wrap', wordWrap:'break-word'}}>{item.generos.join(', ')}</TableCell>
              <TableCell sx={{textWrap:'wrap', wordWrap:'break-word'}}>{item.cantidad}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
    <Dialog open={Boolean(imagenAmpliada)}
    onClose={() => setImagenAmpliada(null)}
    maxWidth="md">
    <DialogContent sx={{position: 'relative', p:1, bgcolor: 'background.paper'}}>
      <IconButton onClick={() => setImagenAmpliada(null)}
      sx={{
        position: 'absolute',
        right: 8,
        top: 8,
        bgcolor: 'rgba(255, 255, 255, 0.8',
        '&:hover': { bgcolor: 'rgba(255, 255, 255, 1'},
      }}
      >
        <CloseIcon />
        </IconButton>

        {imagenAmpliada && (
          <img
          src={imagenAmpliada}
          alt="portada ampliada"
          style={{
            maxWidth: '100%',
            maxHeight: '85vh',
            display: 'block',
            margin: '0 auto',
          }}
          />
        )}
        </DialogContent>
        </Dialog>
    </>
  );

}