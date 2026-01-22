
import React, { useState } from 'react';
import { 
  Type, 
  CheckSquare, 
  ToggleLeft, 
  ChevronDown, 
  Calendar, 
  Search, 
  Upload, 
  Layout, 
  Cpu, 
  MousePointer2,
  AlignLeft,
  Sliders,
  Hash
} from 'lucide-react';
import { TextInputVariations } from './components/inputs/TextInput';
import { SelectVariations } from './components/inputs/SelectInput';
import { ToggleVariations } from './components/inputs/ToggleInput';
import { CheckboxVariations } from './components/inputs/CheckboxInput';
import { RadioVariations } from './components/inputs/RadioInput';
import { DatePickerVariations } from './components/inputs/DatePicker';
import { TextareaVariations } from './components/inputs/TextareaInput';
import { FileUploadVariations } from './components/inputs/FileUpload';
import { SliderVariations } from './components/inputs/SliderInput';
import { NumberInputVariations } from './components/inputs/NumberInput';
import { SearchVariations } from './components/inputs/SearchInput';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');

  const navigation = [
    { id: 'all', name: 'All Components', icon: Layout },
    { id: 'inputs', name: 'Text Fields', icon: Type },
    { id: 'textareas', name: 'Textareas', icon: AlignLeft },
    { id: 'selects', name: 'Dropdowns', icon: ChevronDown },
    { id: 'toggles', name: 'Toggles', icon: ToggleLeft },
    { id: 'checkboxes', name: 'Checkboxes', icon: CheckSquare },
    { id: 'radios', name: 'Radio Buttons', icon: MousePointer2 },
    { id: 'dates', name: 'Date Pickers', icon: Calendar },
    { id: 'files', name: 'File Uploads', icon: Upload },
    { id: 'sliders', name: 'Range Sliders', icon: Sliders },
    { id: 'numbers', name: 'Number Inputs', icon: Hash },
    { id: 'search', name: 'Search Bars', icon: Search },
  ];

  const SectionWrapper: React.FC<{ title: string; children: React.ReactNode; id: string }> = ({ title, children, id }) => {
    if (activeTab !== 'all' && activeTab !== id) return null;
    return (
      <div className="mb-20 scroll-mt-24" id={id}>
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
          <div className="h-px flex-1 bg-slate-200"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {children}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-6">
          <div className="flex items-center gap-2 font-bold text-indigo-600 text-xl">
            <Cpu className="w-8 h-8" />
            <span>FormLabs</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">Design System v1.2</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto pb-6">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeTab === item.id 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'}`} />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-2">Components</p>
            <p className="text-sm leading-relaxed font-medium">33 UI variations ready for your Next.js app.</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            New Update: v1.2 Release
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight">Form Component Suite</h1>
          <p className="mt-4 text-xl text-slate-500 max-w-3xl leading-relaxed">
            A comprehensive playground of accessibility-first, responsive form fields. Each component includes three distinct design philosophies: <span className="text-indigo-600 font-bold underline decoration-indigo-200">Classic</span>, <span className="text-purple-600 font-bold underline decoration-purple-200">Modern</span>, and <span className="text-emerald-600 font-bold underline decoration-emerald-200">Dynamic</span>.
          </p>
        </header>

        <SectionWrapper title="Text Inputs" id="inputs">
          <TextInputVariations />
        </SectionWrapper>

        <SectionWrapper title="Textareas" id="textareas">
          <TextareaVariations />
        </SectionWrapper>

        <SectionWrapper title="Dropdown Selects" id="selects">
          <SelectVariations />
        </SectionWrapper>

        <SectionWrapper title="Toggle Switches" id="toggles">
          <ToggleVariations />
        </SectionWrapper>

        <SectionWrapper title="Checkboxes" id="checkboxes">
          <CheckboxVariations />
        </SectionWrapper>

        <SectionWrapper title="Radio Buttons" id="radios">
          <RadioVariations />
        </SectionWrapper>

        <SectionWrapper title="Date & Time" id="dates">
          <DatePickerVariations />
        </SectionWrapper>

        <SectionWrapper title="File Uploads" id="files">
          <FileUploadVariations />
        </SectionWrapper>

        <SectionWrapper title="Range Sliders" id="sliders">
          <SliderVariations />
        </SectionWrapper>

        <SectionWrapper title="Number Inputs" id="numbers">
          <NumberInputVariations />
        </SectionWrapper>

        <SectionWrapper title="Search Bars" id="search">
          <SearchVariations />
        </SectionWrapper>
      </main>
    </div>
  );
};

export default App;
