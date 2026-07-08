import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, Car, ClipboardCopy, FileText, LayoutDashboard, Plus, Route, Users, WalletCards } from 'lucide-react';
import './styles.css';

const drivers = [
  { type: 'internal', name: 'Milos Skacel', phone: '+420 608 892 999' },
  { type: 'internal', name: 'Vojtech Ebr', phone: '+420 606 782 745' },
  { type: 'internal', name: 'Jiri Pecka', phone: '+420 608 272 701' },
  { type: 'internal', name: 'Miroslav Linek', phone: '+420 606 490 427' },
  { type: 'internal', name: 'Alex Nacvalac', phone: '+420 722 226 602' },
  { type: 'internal', name: 'Martin Micev', phone: '+420 737 144 485' },
  { type: 'external', name: 'Jiri Sramek', phone: '+420 607 786 736', car: 'Mercedes Benz V class', plate: '1AP R971' },
  { type: 'external', name: 'Michal Cenek', phone: '+420 605 904 833', car: 'Mercedes Benz E class', plate: '1AF H983' },
  { type: 'external', name: 'Alik Tadevosjan', phone: '+420 775 973 525', car: 'Mercedes Benz V class', plate: '1AM R909' },
  { type: 'external', name: 'Petr Lauer', phone: '+420 723 171 294', car: 'Mercedes Benz V class', plate: '1AJ E599' }
];

const cars = [
  { name: 'E class Mdriver', clientName: 'Mercedes Benz E class', plate: '1AD B954' },
  { name: 'E class LCZ bile', clientName: 'Mercedes Benz E class', plate: '1AA D538' },
  { name: 'E class LCZ hnede', clientName: 'Mercedes Benz E class', plate: '9AZ 8859' },
  { name: 'V class Vojta', clientName: 'Mercedes Benz V class', plate: '1AL R996' },
  { name: 'V class Mdriver', clientName: 'Mercedes Benz V class', plate: '1AD R824' },
  { name: 'V class Mdriver 2', clientName: 'Mercedes Benz V class', plate: '1AC J792' }
];

const customers = ['DIZAK KETEX', 'Michal Popluhar', 'Milos Skacel', 'MOTTIFY s.r.o.', 'Vojtech Ebr'];

const addresses = [
  'Alchymist Hotel, Trziste 19, 118 00 Mala Strana',
  'Cosmopolitan Hotel, Zlatnicka 1126, 110 00 Nove Mesto',
  'Fairmont Hotel, Parizska 30, 110 00 Josefov',
  'Four Seasons Hotel, Veleslavinova 1098/2a, 110 00 Josefov',
  'Imperial Hotel, Na Porici 1072/15, Praha',
  'Letiste Vaclava Havla, Aviaticka',
  'Letiste Vaclava Havla, Terminal 3',
  'Palace Hotel, Panska 897/12, 110 00 Praha'
];

const favouriteRoutes = [
  { label: 'Imperial - APT E class', from: addresses[4], to: addresses[5], carClientName: 'Mercedes Benz E class', price: 1150 },
  { label: 'APT - Imperial E class', from: addresses[5], to: addresses[4], carClientName: 'Mercedes Benz E class', price: 1300 },
  { label: 'Imperial - APT V class', from: addresses[4], to: addresses[5], carClientName: 'Mercedes Benz V class', price: 1700 },
  { label: 'APT - Imperial V class', from: addresses[5], to: addresses[4], carClientName: 'Mercedes Benz V class', price: 1900 },
  { label: 'Palace - APT E class', from: addresses[7], to: addresses[5], carClientName: 'Mercedes Benz E class', price: 1150 },
  { label: 'APT - Palace E class', from: addresses[5], to: addresses[7], carClientName: 'Mercedes Benz E class', price: 1300 },
  { label: 'Palace - APT V class', from: addresses[7], to: addresses[5], carClientName: 'Mercedes Benz V class', price: 1700 },
  { label: 'APT - Palace V class', from: addresses[5], to: addresses[7], carClientName: 'Mercedes Benz V class', price: 1900 },
  { label: 'Cosmopolitan - APT E class', from: addresses[1], to: addresses[5], carClientName: 'Mercedes Benz E class', price: 1150 },
  { label: 'APT - Cosmopolitan E class', from: addresses[5], to: addresses[1], carClientName: 'Mercedes Benz E class', price: 1300 },
  { label: 'Cosmopolitan - APT V class', from: addresses[1], to: addresses[5], carClientName: 'Mercedes Benz V class', price: 1700 },
  { label: 'APT - Cosmopolitan V class', from: addresses[5], to: addresses[1], carClientName: 'Mercedes Benz V class', price: 1900 },
  { label: 'Alchymist - APT E class', from: addresses[0], to: addresses[5], carClientName: 'Mercedes Benz E class', price: 1800 },
  { label: 'APT - Alchymist E class', from: addresses[5], to: addresses[0], carClientName: 'Mercedes Benz E class', price: 1800 },
  { label: 'Alchymist - APT V class', from: addresses[0], to: addresses[5], carClientName: 'Mercedes Benz V class', price: 2400 },
  { label: 'APT - Alchymist V class', from: addresses[5], to: addresses[0], carClientName: 'Mercedes Benz V class', price: 2400 }
];

function today() { return new Date().toISOString().slice(0, 10); }
function shortAddress(value) { return value?.split(',')[0] || value || ''; }
function money(v) { return `${Number(v || 0).toLocaleString('cs-CZ')} Kč`; }

const seedRides = [
  { id: 'R-1001', date: today(), time: '09:00', customer: 'MOTTIFY s.r.o.', passenger: 'Suzanne Ferro', from: addresses[5], to: addresses[4], driver: 'Jiri Sramek', driverPhone: '+420 607 786 736', car: 'Mercedes Benz V class', plate: '1AP R971', price: 1900, status: 'Driver assigned' },
  { id: 'R-1002', date: today(), time: '11:30', customer: 'DIZAK KETEX', passenger: 'Mr. Brown', from: addresses[7], to: addresses[5], driver: 'Milos Skacel', driverPhone: '+420 608 892 999', car: 'Mercedes Benz E class', plate: '1AD B954', price: 1150, status: 'Created' }
];

function App() {
  const [active, setActive] = useState('dashboard');
  const [rides, setRides] = useState(seedRides);
  const [draft, setDraft] = useState({ date: today(), time: '', customer: customers[0], passenger: '', from: addresses[5], to: addresses[4], driver: drivers[0].name, driverPhone: drivers[0].phone, carSelect: cars[0].name, car: cars[0].clientName, plate: cars[0].plate, price: 0, status: 'Created' });
  const selectedDriver = drivers.find(d => d.name === draft.driver) || drivers[0];

  function updateDriver(name) {
    const d = drivers.find(x => x.name === name);
    if (!d) return;
    if (d.type === 'external') setDraft({ ...draft, driver: d.name, driverPhone: d.phone, car: d.car, plate: d.plate, carSelect: '' });
    else {
      const c = cars.find(x => x.name === draft.carSelect) || cars[0];
      setDraft({ ...draft, driver: d.name, driverPhone: d.phone, car: c.clientName, plate: c.plate, carSelect: c.name });
    }
  }

  function updateCar(name) {
    const c = cars.find(x => x.name === name);
    if (c) setDraft({ ...draft, carSelect: c.name, car: c.clientName, plate: c.plate });
  }

  function applyRoute(label) {
    const r = favouriteRoutes.find(x => x.label === label);
    if (!r) return;
    const c = cars.find(x => x.clientName === r.carClientName) || cars[0];
    const driver = drivers.find(d => d.name === draft.driver);
    setDraft({ ...draft, from: r.from, to: r.to, price: r.price, carSelect: driver?.type === 'external' ? '' : c.name, car: driver?.type === 'external' ? draft.car : r.carClientName, plate: driver?.type === 'external' ? draft.plate : c.plate });
  }

  function saveRide() {
    const ride = { ...draft, id: `R-${Date.now().toString().slice(-6)}` };
    setRides([ride, ...rides]);
    setActive('calendar');
  }

  function driverDetails(ride = draft) {
    return `Your chauffeur details\n\nDate: ${ride.date}\nTime: ${ride.time}\n\nFrom: ${shortAddress(ride.from)}\nTo: ${shortAddress(ride.to)}\n\nDriver: ${ride.driver}\nContact: ${ride.driverPhone}\n\nCar: ${ride.car}\nLicence plate: ${ride.plate}`;
  }

  async function copyDetails(ride) {
    await navigator.clipboard.writeText(driverDetails(ride));
    alert('Copied to clipboard ✅');
  }

  function exportCsv() {
    const header = ['Date','Time','Customer','Passenger','From','To','Driver','Car','Plate','Price','Status'];
    const rows = rides.map(r => [r.date,r.time,r.customer,r.passenger,r.from,r.to,r.driver,r.car,r.plate,r.price,r.status]);
    const csv = [header, ...rows].map(row => row.map(v => `"${String(v ?? '').replaceAll('"','""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `mdriver-rides-${today()}.csv`; a.click(); URL.revokeObjectURL(url);
  }

  const stats = useMemo(() => ({ today: rides.filter(r => r.date === today()).length, revenue: rides.reduce((a,r)=>a+Number(r.price||0),0), waiting: rides.filter(r=>r.status==='Created').length }), [rides]);

  return <div className="shell">
    <aside>
      <div className="brand"><div className="logo">M</div><div><b>Mdriver</b><span>Operations</span></div></div>
      {[['dashboard', LayoutDashboard, 'Dashboard'], ['calendar', CalendarDays, 'Calendar'], ['new', Plus, 'New Ride'], ['reports', WalletCards, 'Reports']].map(([id, Icon, label]) => <button key={id} onClick={()=>setActive(id)} className={active===id?'active':''}><Icon size={18}/>{label}</button>)}
    </aside>
    <main>
      <header><h1>{active === 'dashboard' ? 'Dashboard' : active === 'calendar' ? 'Ride Calendar' : active === 'new' ? 'New Ride' : 'Reports'}</h1><button className="primary" onClick={()=>setActive('new')}>New Ride</button></header>
      {active === 'dashboard' && <section>
        <div className="cards"><div className="card"><span>Today's rides</span><b>{stats.today}</b></div><div className="card"><span>Waiting</span><b>{stats.waiting}</b></div><div className="card"><span>Total revenue</span><b>{money(stats.revenue)}</b></div></div>
        <h2>Today timeline</h2><RideList rides={rides.filter(r=>r.date===today())} copyDetails={copyDetails}/>
      </section>}
      {active === 'calendar' && <section><div className="toolbar"><button onClick={exportCsv}>Export CSV for invoicing</button></div><RideList rides={rides} copyDetails={copyDetails}/></section>}
      {active === 'new' && <section className="formGrid">
        <div className="panel"><h2><Route size={20}/> Ride</h2><label>Favourite route<select onChange={e=>applyRoute(e.target.value)} defaultValue=""><option value="">Choose route...</option>{favouriteRoutes.map(r=><option key={r.label}>{r.label}</option>)}</select></label><div className="two"><label>Date<input type="date" value={draft.date} onChange={e=>setDraft({...draft,date:e.target.value})}/></label><label>Time<input value={draft.time} onChange={e=>setDraft({...draft,time:e.target.value})} placeholder="09:00"/></label></div><label>From<input list="addresses" value={draft.from} onChange={e=>setDraft({...draft,from:e.target.value})}/></label><label>To<input list="addresses" value={draft.to} onChange={e=>setDraft({...draft,to:e.target.value})}/></label><datalist id="addresses">{addresses.map(a=><option key={a} value={a}/>)}</datalist></div>
        <div className="panel"><h2><Users size={20}/> Client</h2><label>Customer<select value={draft.customer} onChange={e=>setDraft({...draft,customer:e.target.value})}>{customers.map(c=><option key={c}>{c}</option>)}</select></label><label>Passenger<input value={draft.passenger} onChange={e=>setDraft({...draft,passenger:e.target.value})}/></label><label>Price<input type="number" value={draft.price} onChange={e=>setDraft({...draft,price:e.target.value})}/></label></div>
        <div className="panel wide"><h2><Car size={20}/> Driver and vehicle</h2><label>Driver<select value={draft.driver} onChange={e=>updateDriver(e.target.value)}><optgroup label="Mdriver Drivers">{drivers.filter(d=>d.type==='internal').map(d=><option key={d.name}>{d.name}</option>)}</optgroup><optgroup label="External Drivers">{drivers.filter(d=>d.type==='external').map(d=><option key={d.name}>{d.name}</option>)}</optgroup></select></label><div className="two"><label>Driver phone<input value={draft.driverPhone} readOnly/></label>{selectedDriver.type==='internal' && <label>Vehicle<select value={draft.carSelect} onChange={e=>updateCar(e.target.value)}>{cars.map(c=><option key={c.name}>{c.name}</option>)}</select></label>}</div><label>Licence plate<input value={draft.plate} readOnly/></label><p className="hint">External drivers fill vehicle and licence plate automatically.</p></div>
        <div className="actions"><button className="primary" onClick={saveRide}>Save Ride</button><button onClick={()=>copyDetails(draft)}><ClipboardCopy size={18}/> Copy Driver Details</button><button onClick={()=>alert('Contract PDF module will be added in Sprint 2.')}><FileText size={18}/> Generate Contract</button></div>
      </section>}
      {active === 'reports' && <section><div className="cards"><div className="card"><span>Rides</span><b>{rides.length}</b></div><div className="card"><span>Revenue</span><b>{money(stats.revenue)}</b></div></div><button onClick={exportCsv}>Export monthly CSV</button></section>}
    </main>
  </div>
}

function RideList({ rides, copyDetails }) {
  if (!rides.length) return <p className="empty">No rides yet.</p>;
  return <div className="rides">{rides.map(r => <div className="ride" key={r.id}><div><b>{r.time} · {shortAddress(r.from)} → {shortAddress(r.to)}</b><span>{r.date} · {r.customer} · {r.passenger || 'No passenger'}</span><small>{r.driver} · {r.car} · {r.plate}</small></div><div className="right"><strong>{money(r.price)}</strong><em>{r.status}</em><button onClick={()=>copyDetails(r)}>Copy details</button><button onClick={()=>alert(`Driver link demo: /driver/${r.id}\nClient tracking demo: /tracking/${r.id}`)}>Links</button></div></div>)}</div>
}

createRoot(document.getElementById('root')).render(<App />);
