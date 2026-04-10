import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './Landing.jsx';
import Board from './Board.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/board" element={<Board />} />
    </Routes>
  );
}