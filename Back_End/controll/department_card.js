// Controller for Hospital operations - Updated for filtering fix
const Hospital = require('../Models/department_model');


const getalldepartment = async (req, res) => {
  try {
    const { department, specialization } = req.query;
    let filter = {};

    if (department) {
      filter.department = { $regex: department, $options: 'i' };
    }

    if (specialization) {
      filter.specialization = { $regex: specialization, $options: 'i' };
    }

    const departments = await Hospital.find(filter);

    return res.status(200).json({
      success: true,
      message: departments.length
        ? "Departments fetched successfully"
        : "No departments found",
      count: departments.length,
      data: departments
    });

  } catch (error) {
    console.error("Error in getAllDepartments:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

const getalldepartmentByid = async (req, res) => {
  try {
    const hospitalById = req.params.id;

    const details = await Hospital.findById(hospitalById);

    if (!details) {
      return res.status(404).json({
        success: false,
        message: 'This hospital id is not found'
      });
    }

    res.status(202).json({
      success: true,
      message: 'Hospital found successfully',
      data: details
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
}

const adddepartment = async (req, res) => {
  try {
    const add = req.body;

    const newdetails = await Hospital.create(add);

    res.status(201).json({
      success: true,
      message: 'Added successfully',
      data: newdetails
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

const Updateddepartment = async (req, res) => {
  try {

    const updatedata = req.body;
    const hospitalId = req.params.id;

    const updateHos = await Hospital.findByIdAndUpdate(
      hospitalId,
      updatedata,
      {
        new: true,
        // runValidators: true
      }
    );

    if (!updateHos) {
      return res.status(404).json({
        success: false,
        message: "Hospital not found"
      });
    }

    res.status(200).json({
      success: true,
      message: 'Hospital updated successfully',
      data: updateHos
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};

const deletedId = async (req, res) => {
  try {
    const hosID = req.params.id; 

    const deletehos = await Hospital.findByIdAndDelete(hosID);

    if (!deletehos) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Deleted successfully',
      data: deletehos, // optional
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};





module.exports = { getalldepartment, getalldepartmentByid, adddepartment, Updateddepartment, deletedId };

