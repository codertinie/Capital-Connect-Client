import MUIDataTable from "mui-datatables";


const MuidataTable = () => {

  const columns = [
    {
      name: "student",
      label: "Student",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "flying_time",
      label: "Flying time",
      options: {
        filter: true,
        sort: true,
      },
    },
    {
      name: "instructor",
      label: "Instructor",
      options: {
        filter: true,
        sort: false,
      },
    },
    // {
    //   name: "state",
    //   label: "State",
    //   options: {
    //     filter: true,
    //     sort: false,
    //   },
    // },
  ];
  
  const data = [
    {
      student: "Martin Munyao",
      flying_time: "11am - 2pm",
      instructor: "Kennedy Munyao"
    },
    {
      student: "Eunice Munyao",
      flying_time: "2am - 4pm",
      instructor: "Kennedy Munyao"
    },
    {
      student: "elizabeth Syokau",
      flying_time: "9am - 11am",
      instructor: "Sharon pilot"
    }
  ];
  
  const options = {
    filterType: "checkbox"
  };

  return (
    <div className="container">
    <MUIDataTable 
      title={"Flights Schedule"}
      data={data}
      columns={columns}
      options={options}
    />
    </div>
  )
}

export default MuidataTable;
