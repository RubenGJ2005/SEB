import { Paper, Table, TableRow, TableCell, TableBody, TableHead, Dialog, DialogContent, IconButton } from '@mui/material';
import styles from '@/app/styles/Home.module.css'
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
  return (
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
                  style={{'borderRadius':'3px'}}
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
  );
}