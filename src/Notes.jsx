import { useState } from 'react';

export function Notes() {
  const [notesArray, setNotesArray] = useState([
    { id: 0, value: 'Alex', checked: false },
    { id: 1, value: 'Morty', checked: true },
    { id: 2, value: 'Rick', checked: false },
    { id: 3, value: 'Sandy', checked: true },
    { id: 4, value: 'Jhon', checked: true },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRenaming, setIsRenaming] = useState(false);
  const [renamingObj, setRenamingObj] = useState({});
  const [inputRename, setInputRename] = useState('');
  return (
    <div className='notes'>
      <div className='notes-adding'>
        <input
          className='notes-adding__input'
          onChange={(e) => setInputValue(e.target.value)}
          type='text'
          value={inputValue}
        />
        <button
          className='notes-adding__button'
          onClick={() =>
            setNotesArray([
              { id: new Date(), value: inputValue, checked: false },
              ...notesArray,
            ])
          }
        >
          Add note
        </button>
      </div>

      <ol className='notes-list'>
        {notesArray.map((note) => {
          return (
            <div className='notes-list-note-block'>
              <input
                className='notes-list-note-block__checkbox'
                type='checkbox'
                name='success'
                onChange={() =>
                  setNotesArray(
                    notesArray.map((n) => {
                      if (n === note) {
                        n.checked = !n.checked;
                      }
                      return n;
                    }),
                  )
                }
                checked={note.checked}
              />
              {isRenaming && note == renamingObj ? (
                <input
                  type='text'
                  onChange={(e) => setInputRename(e.target.value)}
                  value={inputRename}
                  onKeyDown={(key) => {
                    if (key.code === 'Escape') {
                      setIsRenaming(!isRenaming);
                    }
                    if (key.code === 'Enter') {
                      setNotesArray(
                        notesArray.map((n) => {
                          if (n === note) {
                            n.value = inputRename;
                          }
                          return n;
                        }),
                      );
                      setIsRenaming(!isRenaming);
                    }
                  }}
                />
              ) : (
                <li
                  style={note.checked ? { textDecoration: 'line-through' } : {}}
                  className='notes-list-note-block__li'
                  key={note.id}
                >
                  {note.value}
                </li>
              )}
              {!isRenaming && (
                <button
                  className='notes-list-note-block__rename-btn'
                  onClick={() => {
                    setIsRenaming(!isRenaming);
                    setRenamingObj(note);
                    setInputRename(note.value);
                  }}
                >
                  Rename
                </button>
              )}
              <button
                className='notes-list-note-block__delete-btn'
                onClick={() => {
                  setNotesArray(
                    notesArray.filter((n) => {
                      return n.id === note.id ? false : true;
                    }),
                  );
                }}
              >
                Delete
              </button>
            </div>
          );
        })}
      </ol>
    </div>
  );
}
