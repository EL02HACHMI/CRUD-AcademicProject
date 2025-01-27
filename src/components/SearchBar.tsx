import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

type Action = {
  label: string;
  path?: string;
  action?: () => void;
};

type SearchBarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const SearchBar: React.FC<SearchBarProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [actions, setActions] = useState<Action[]>([]);
    const [selectedActionIndex, setSelectedActionIndex] = useState(-1);
    const navigate = useNavigate();
    const searchBarRef = useRef<HTMLDivElement>(null);

  const filteredActions = actions.filter(action =>
    action.label.toLowerCase().includes(query.toLowerCase())
    );

    const selectAction = (index: number) => {
         if (index >= 0 && index < filteredActions.length) {
            setSelectedActionIndex(index);
        }
    }
    const executeSelectedAction = useCallback(() => {
        if (selectedActionIndex >= 0 && selectedActionIndex < filteredActions.length) {
             const selectedAction = filteredActions[selectedActionIndex];
            if (selectedAction.path) {
                 navigate(selectedAction.path);
                } else if (selectedAction.action) {
                    selectedAction.action();
                }
              onClose()
             setQuery('');
             setSelectedActionIndex(-1)

          }
    }, [selectedActionIndex, filteredActions, navigate, onClose]);



  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown") {
           selectAction(
                    Math.min(
                        selectedActionIndex + 1,
                         filteredActions.length - 1
                    )
                );
      } else if (event.key === "ArrowUp") {
          selectAction(Math.max(selectedActionIndex - 1, 0));

      } else if (event.key === "Enter") {
            executeSelectedAction();
      }
        else if (event.key === "Escape") {
            onClose()
              setQuery('')
                setSelectedActionIndex(-1)

        }

    };

    if(isOpen) {
        window.addEventListener('keydown', handleKeyDown);
    }

     return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };

  }, [isOpen, filteredActions, selectedActionIndex, onClose, executeSelectedAction]);


    useEffect(() => {
        setActions([
              { label: "Voir la liste des parcours", path: "/parcours" },
               { label: "Créer un parcours", action: () => navigate("/parcours") },
                 { label: "Voir la liste des UEs", path: "/ues" },
                { label: "Voir la liste des etudiants", path: "/etudiants" },

                 { label: "Créer une UE", action: () => navigate("/ues") },
                { label: "Créer un étudiant", action: () => navigate("/etudiants") }
        ]);
    },[navigate])


  if (!isOpen) return null;

  const handleActionClick = (index:number) => {
      selectAction(index)
        executeSelectedAction()
     }

  return (
    <div
     ref={searchBarRef}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center pt-20 z-50"
      onClick={(e) => {
        if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        onClose()
          setQuery('')
            setSelectedActionIndex(-1)
       }}}
    >
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-4 relative ">
           <input
                type="text"
                placeholder="Rechercher une action rapide"
                value={query}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
           <ul className='space-y-2 mt-2'>
          {filteredActions.map((action, index) => (
              <li key={index}
                onClick={() => handleActionClick(index)}
                className={`p-2 rounded-md hover:bg-gray-100 cursor-pointer ${selectedActionIndex === index ? 'bg-blue-100' : '' } `}
              >
              {action.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};